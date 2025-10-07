import { z } from "zod"

// Validation schema for contact form
export const contactFormSchema = z.object({
  fullName: z
    .string()
    .min(1, "Imię i nazwisko jest wymagane")
    .min(2, "Imię i nazwisko musi mieć co najmniej 2 znaki")
    .trim(),
  email: z
    .string()
    .min(1, "Email jest wymagany")
    .email("Nieprawidłowy format email")
    .refine(email => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      return emailRegex.test(email)
    }, "Nieprawidłowy format email (musi zawierać @, min 1 znak po @, kropkę i min 1 znak po kropce)"),
  phone: z
    .string()
    .optional()
    .refine(phone => {
      if (!phone) return true // Phone is optional
      const digits = phone.replace(/\D/g, "")
      return digits.length === 9
    }, "Telefon musi mieć 9 cyfr"),
  subject: z
    .string()
    .min(1, "Temat jest wymagany")
    .min(3, "Temat musi mieć co najmniej 3 znaki")
    .trim(),
  message: z
    .string()
    .min(1, "Wiadomość jest wymagana")
    .min(10, "Wiadomość musi mieć co najmniej 10 znaków")
    .trim()
})

export type ContactFormData = z.infer<typeof contactFormSchema>

// Function to format phone number
export const formatPhone = (phone: string): string => {
  // Remove all non-digit characters
  const digits = phone.replace(/\D/g, "")

  // Limit to 9 digits
  const limitedDigits = digits.slice(0, 9)

  // Add spaces after 3rd and 6th digits
  if (limitedDigits.length > 6) {
    return `${limitedDigits.slice(0, 3)} ${limitedDigits.slice(
      3,
      6
    )} ${limitedDigits.slice(6)}`
  } else if (limitedDigits.length > 3) {
    return `${limitedDigits.slice(0, 3)} ${limitedDigits.slice(3)}`
  }

  return limitedDigits
}

// Function to validate form
export const validateContactForm = (
  data: ContactFormData
): { isValid: boolean; errors: Record<string, string> } => {
  try {
    contactFormSchema.parse(data)
    return { isValid: true, errors: {} }
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errors: Record<string, string> = {}
      error.issues.forEach((err: z.ZodIssue) => {
        if (err.path[0]) {
          errors[err.path[0] as string] = err.message
        }
      })
      return { isValid: false, errors }
    }
    return { isValid: false, errors: { general: "Wystąpił błąd walidacji" } }
  }
}

// Default export for compatibility
export default {
  contactFormSchema,
  formatPhone,
  validateContactForm
}
