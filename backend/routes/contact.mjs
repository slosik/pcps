import {
  escapeHtml,
  createTableFromRows,
  validateRequiredFields
} from "../utils/validation.mjs"
import { sendEmailWithConfirmation } from "../utils/emailService.mjs"
import { validateServerConfig, config } from "../config/index.mjs"
import {
  createContactEmailTemplate,
  createContactEmailTextTemplate
} from "../email-templates/contact-email.mjs"
import {
  createContactConfirmationEmailTemplate,
  createContactConfirmationEmailTextTemplate
} from "../email-templates/contact-confirmation-email.mjs"

export const contactHandler = async (req, res) => {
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
      to: config.supportToEmail,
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
}
