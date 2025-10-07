export const escapeHtml = input =>
  String(input)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")

export const createTableFromRows = rows => {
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

export const validateRequiredFields = (fields, res) => {
  const missing = Object.entries(fields).filter(([key, value]) => !value)
  if (missing.length > 0) {
    return res.status(400).json({
      error: `Brakujące pola: ${missing.map(([key]) => key).join(", ")}`
    })
  }
  return true
}
