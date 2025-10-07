export function createConfirmationEmailTemplate({ personTable, supportTable }) {
  return `<!DOCTYPE html>
<html lang="pl">
  <body style="margin:0;padding:0;background:#f7f7f9;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#111827;">
    <div style="max-width:640px;margin:0 auto;padding:24px;">
      <div style="background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;">
        <div style="padding:20px 24px;border-bottom:1px solid #e5e7eb;background:#f9fafb;">
          <h1 style="margin:0;font-size:18px;line-height:1.3;color:#111827;">Potwierdzenie wysłania wiadomości</h1>
          <p style="margin:6px 0 0;font-size:14px;color:#6b7280;">Twoja wiadomość została pomyślnie wysłana</p>
        </div>
        <div style="padding:16px 24px;">
          <h2 style="margin:0 0 8px 0;font-size:16px;color:#111827;">Szczegóły wysłanej wiadomości</h2>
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
          
          <div style="margin-top:20px;padding:12px;background:#f0f9ff;border:1px solid #0ea5e9;border-radius:8px;">
            <p style="margin:0;font-size:14px;color:#0c4a6e;">
              <strong>Status:</strong> Wiadomość została pomyślnie wysłana do zespołu wsparcia.<br>
              <strong>Data wysłania:</strong> ${new Date().toLocaleString("pl-PL")}<br>
              <strong>ID zgłoszenia:</strong> ${Date.now()}
            </p>
          </div>
        </div>
        <div style="padding:14px 24px;background:#f9fafb;border-top:1px solid #e5e7eb;color:#6b7280;font-size:12px;">
          To jest automatyczne potwierdzenie wysłania wiadomości. Nie odpowiadaj na ten mail.
        </div>
      </div>
    </div>
  </body>
</html>`
}

export function createConfirmationEmailTextTemplate({ lines }) {
  return `Potwierdzenie wysłania wiadomości

Twoja wiadomość została pomyślnie wysłana do zespołu wsparcia.

Szczegóły wysłanej wiadomości:
${lines.join("\n")}

Status: Wiadomość została pomyślnie wysłana do zespołu wsparcia.
Data wysłania: ${new Date().toLocaleString("pl-PL")}
ID zgłoszenia: ${Date.now()}

---
To jest automatyczne potwierdzenie wysłania wiadomości. Nie odpowiadaj na ten mail.`
}
