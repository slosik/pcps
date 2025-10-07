export function createSupportEmailTemplate({
  subject,
  personTable,
  supportTable,
  escapeHtml
}) {
  return `<!DOCTYPE html>
<html lang="pl">
  <body style="margin:0;padding:0;background:#f7f7f9;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#111827;">
    <div style="max-width:640px;margin:0 auto;padding:24px;">
      <div style="background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;">
        <div style="padding:20px 24px;border-bottom:1px solid #e5e7eb;background:#f9fafb;">
          <h1 style="margin:0;font-size:18px;line-height:1.3;color:#111827;">Nowe zgłoszenie wsparcia</h1>
          <p style="margin:6px 0 0;font-size:14px;color:#6b7280;">${escapeHtml(
            subject
          )}</p>
        </div>
        <div style="padding:16px 24px;">
          <h2 style="margin:0 0 8px 0;font-size:16px;color:#111827;">Osoba wspierająca</h2>
          <table role="presentation" cellspacing="0" cellpadding="0" style="border-collapse:collapse;width:100%;margin-bottom:16px;">
            <tbody>
              ${personTable}
            </tbody>
          </table>

          <h2 style="margin:20px 0 8px 0;font-size:16px;color:#111827;">Wsparcie dla</h2>
          <table role="presentation" cellspacing="0" cellpadding="0" style="border-collapse:collapse;width:100%;">
            <tbody>
              ${supportTable}
            </tbody>
          </table>
        </div>
        <div style="padding:14px 24px;background:#f9fafb;border-top:1px solid #e5e7eb;color:#6b7280;font-size:12px;">
          Wiadomość wygenerowana automatycznie. Użyj funkcji „Odpowiedz", aby skontaktować się z nadawcą.
        </div>
      </div>
    </div>
  </body>
</html>`
}

export function createSupportEmailTextTemplate({ lines }) {
  return lines.join("\n")
}
