import "dotenv/config"
import express from "express"
import cors from "cors"
import { Resend } from "resend"
import {
  createSupportEmailTemplate,
  createSupportEmailTextTemplate
} from "./email-templates/support-email.mjs"
import {
  createConfirmationEmailTemplate,
  createConfirmationEmailTextTemplate
} from "./email-templates/confirmation-email.mjs"
import {
  createContactEmailTemplate,
  createContactEmailTextTemplate
} from "./email-templates/contact-email.mjs"
import {
  createContactConfirmationEmailTemplate,
  createContactConfirmationEmailTextTemplate
} from "./email-templates/contact-confirmation-email.mjs"

const app = express()
app.use(cors())
app.use(express.json())

// Configuration
const resendApiKey = process.env.RESEND_API_KEY
const supportToEmail = process.env.SUPPORT_TO_EMAIL
const supportFromEmail = process.env.SUPPORT_FROM_EMAIL || "onboarding@resend.dev"
const isProduction = process.env.NODE_ENV === "production"

if (!resendApiKey) {
  console.warn("[WARN] RESEND_API_KEY is not set. Email sending will fail.")
}
if (!supportToEmail) {
  console.warn("[WARN] SUPPORT_TO_EMAIL is not set. Emails will have no recipient.")
}

const resend = new Resend(resendApiKey || "")

// Utility functions
const escapeHtml = input =>
  String(input)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")

const createTableFromRows = rows => {
  return rows
    .filter(Boolean)
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:8px 12px;border-bottom:1px solid #eeeeee;color:#6b7280;width:40%">${label}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #eeeeee;color:#111827">${value}</td>
        </tr>`
    )
    .join("")
}

const validateRequiredFields = (fields, res) => {
  const missing = Object.entries(fields).filter(([key, value]) => !value)
  if (missing.length > 0) {
    return res.status(400).json({
      error: `Brakujące pola: ${missing.map(([key]) => key).join(", ")}`
    })
  }
  return true
}

const validateServerConfig = res => {
  if (!supportToEmail) {
    return res
      .status(500)
      .json({ error: "Server misconfiguration: SUPPORT_TO_EMAIL missing" })
  }
  if (!resendApiKey) {
    return res
      .status(500)
      .json({ error: "Server misconfiguration: RESEND_API_KEY missing" })
  }
  return true
}

const sendEmailWithConfirmation = async ({
  to,
  replyTo,
  subject,
  textTemplate,
  htmlTemplate,
  confirmationSubject,
  confirmationTextTemplate,
  confirmationHtmlTemplate
}) => {
  // Send main email
  const mainResult = await resend.emails.send({
    from: isProduction ? supportFromEmail : "onboarding@resend.dev",
    to,
    reply_to: replyTo,
    subject,
    text: textTemplate,
    html: htmlTemplate
  })

  if (mainResult.error) {
    console.error("[Resend error - main email]", mainResult.error)
    const message =
      mainResult.error?.message ||
      mainResult.error?.error ||
      JSON.stringify(mainResult.error) ||
      "Failed to send email"
    const status = Number(mainResult.error?.statusCode) || 500
    throw { status: status === 403 ? 500 : status, message }
  }

  // Send confirmation email
  const confirmationResult = await resend.emails.send({
    from: isProduction ? supportFromEmail : "onboarding@resend.dev",
    to: replyTo,
    subject: confirmationSubject,
    text: confirmationTextTemplate,
    html: confirmationHtmlTemplate
  })

  if (confirmationResult.error) {
    console.error("[Resend error - confirmation email]", confirmationResult.error)
    console.warn(
      "Failed to send confirmation email, but main email was sent successfully"
    )
  }

  return {
    mainEmailSent: true,
    confirmationEmailSent: !confirmationResult.error
  }
}

// API Endpoints
app.post("/api/support", async (req, res) => {
  try {
    const {
      fullName,
      email,
      amount,
      message,
      entityType,
      id,
      title,
      helpType,
      description,
      childDescription
    } = req.body || {}

    if (!validateRequiredFields({ fullName, email }, res)) return
    if (!validateServerConfig(res)) return

    const subject = `Nowe wsparte dziecko: ${
      title || `${entityType || "entity"} #${id || ""}`
    }`.trim()
    const escapedMessage = escapeHtml(message || "(brak)").replace(/\n/g, "<br/>")
    const escapedChildDescription = escapeHtml(
      childDescription || description || "(brak)"
    ).replace(/\n/g, "<br/>")

    const personRows = [
      ["Imię i nazwisko", escapeHtml(fullName)],
      [
        "E-mail",
        `<a href="mailto:${escapeHtml(
          email
        )}" style="color:#2563eb;text-decoration:none;">${escapeHtml(email)}</a>`
      ],
      amount ? ["Kwota", escapeHtml(amount)] : null,
      [
        "Wiadomość",
        `<div style="white-space:normal;line-height:1.6;">${escapedMessage}</div>`
      ]
    ]

    const supportRows = [
      title ? ["Tytuł", escapeHtml(title)] : null,
      entityType ? ["Typ", escapeHtml(entityType)] : null,
      id ? ["ID", escapeHtml(id)] : null,
      helpType ? ["Typ pomocy", escapeHtml(helpType)] : null,
      [
        "Opis dziecka",
        `<div style="white-space:normal;line-height:1.6;">${escapedChildDescription}</div>`
      ]
    ]

    const lines = [
      `Imię i nazwisko: ${fullName}`,
      `E-mail: ${email}`,
      helpType ? `Typ pomocy: ${helpType}` : null,
      amount ? `Kwota: ${amount}` : null,
      entityType ? `Typ: ${entityType}` : null,
      id ? `ID: ${id}` : null,
      title ? `Tytuł: ${title}` : null,
      "",
      "Wiadomość:",
      message || "(brak)"
    ].filter(Boolean)

    const result = await sendEmailWithConfirmation({
      to: supportToEmail,
      replyTo: email,
      subject,
      textTemplate: createSupportEmailTextTemplate({ lines }),
      htmlTemplate: createSupportEmailTemplate({
        subject,
        personTable: createTableFromRows(personRows),
        supportTable: createTableFromRows(supportRows),
        escapeHtml
      }),
      confirmationSubject: `Potwierdzenie: ${subject}`,
      confirmationTextTemplate: createConfirmationEmailTextTemplate({ lines }),
      confirmationHtmlTemplate: createConfirmationEmailTemplate({
        personTable: createTableFromRows(personRows),
        supportTable: createTableFromRows(supportRows)
      })
    })

    return res.status(200).json({ ok: true, ...result })
  } catch (err) {
    console.error(err)
    if (err.status && err.message) {
      return res.status(err.status).json({ error: err.message })
    }
    return res.status(500).json({ error: "Unexpected server error" })
  }
})

app.post("/api/contact", async (req, res) => {
  try {
    const { fullName, email, phone, subject, message } = req.body || {}

    if (!validateRequiredFields({ fullName, email, subject, message }, res)) return
    if (!validateServerConfig(res)) return

    const emailSubject = `Kontakt: ${subject}`
    const escapedMessage = escapeHtml(message).replace(/\n/g, "<br/>")

    const personRows = [
      ["Imię i nazwisko", escapeHtml(fullName)],
      [
        "E-mail",
        `<a href="mailto:${escapeHtml(
          email
        )}" style="color:#2563eb;text-decoration:none;">${escapeHtml(email)}</a>`
      ],
      phone ? ["Telefon", escapeHtml(phone)] : null,
      ["Temat", escapeHtml(subject)],
      [
        "Wiadomość",
        `<div style="white-space:normal;line-height:1.6;">${escapedMessage}</div>`
      ]
    ]

    const lines = [
      `Imię i nazwisko: ${fullName}`,
      `E-mail: ${email}`,
      phone ? `Telefon: ${phone}` : null,
      `Temat: ${subject}`,
      "",
      "Wiadomość:",
      message
    ].filter(Boolean)

    const result = await sendEmailWithConfirmation({
      to: supportToEmail,
      replyTo: email,
      subject: emailSubject,
      textTemplate: createContactEmailTextTemplate({ lines }),
      htmlTemplate: createContactEmailTemplate({
        subject: emailSubject,
        personTable: createTableFromRows(personRows),
        escapeHtml
      }),
      confirmationSubject: `Potwierdzenie: ${emailSubject}`,
      confirmationTextTemplate: createContactConfirmationEmailTextTemplate({ lines }),
      confirmationHtmlTemplate: createContactConfirmationEmailTemplate({
        personTable: createTableFromRows(personRows)
      })
    })

    return res.status(200).json({ ok: true, ...result })
  } catch (err) {
    console.error(err)
    if (err.status && err.message) {
      return res.status(err.status).json({ error: err.message })
    }
    return res.status(500).json({ error: "Unexpected server error" })
  }
})

const port = Number(process.env.PORT) || 5174
app.listen(port, () => {
  console.log(`[API] Listening on http://localhost:${port}`)
})
