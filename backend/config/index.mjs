import "dotenv/config"

export const config = {
  port: Number(process.env.PORT) || 5174,
  resendApiKey: process.env.RESEND_API_KEY,
  supportToEmail: process.env.SUPPORT_TO_EMAIL,
  supportFromEmail: process.env.SUPPORT_FROM_EMAIL || "onboarding@resend.dev",
  isProduction: process.env.NODE_ENV === "production"
}

// Validation
if (!config.resendApiKey) {
  console.warn("[WARN] RESEND_API_KEY is not set. Email sending will fail.")
}
if (!config.supportToEmail) {
  console.warn("[WARN] SUPPORT_TO_EMAIL is not set. Emails will have no recipient.")
}

export const validateServerConfig = res => {
  if (!config.supportToEmail) {
    return res
      .status(500)
      .json({ error: "Server misconfiguration: SUPPORT_TO_EMAIL missing" })
  }
  if (!config.resendApiKey) {
    return res
      .status(500)
      .json({ error: "Server misconfiguration: RESEND_API_KEY missing" })
  }
  return true
}
