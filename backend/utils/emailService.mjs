import { Resend } from "resend"
import { config } from "../config/index.mjs"

const resend = new Resend(config.resendApiKey || "")

export const sendEmailWithConfirmation = async ({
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
    from: config.isProduction ? config.supportFromEmail : "onboarding@resend.dev",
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
    from: config.isProduction ? config.supportFromEmail : "onboarding@resend.dev",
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
