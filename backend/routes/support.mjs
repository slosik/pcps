import {
  escapeHtml,
  createTableFromRows,
  validateRequiredFields
} from "../utils/validation.mjs"
import { sendEmailWithConfirmation } from "../utils/emailService.mjs"
import { validateServerConfig, config } from "../config/index.mjs"
import {
  createSupportEmailTemplate,
  createSupportEmailTextTemplate
} from "../email-templates/support-email.mjs"
import {
  createConfirmationEmailTemplate,
  createConfirmationEmailTextTemplate
} from "../email-templates/confirmation-email.mjs"

export const supportHandler = async (req, res) => {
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
      to: config.supportToEmail,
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
}
