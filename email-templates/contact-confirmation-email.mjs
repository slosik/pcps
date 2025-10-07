export function createContactConfirmationEmailTemplate({ personTable }) {
  return `<!DOCTYPE html>
<html lang="pl">
  <body style="margin:0;padding:0;background:#f7f7f9;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#111827;">
    <div style="max-width:640px;margin:0 auto;padding:24px;">
      <div style="background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;">
        <div style="padding:20px 24px;border-bottom:1px solid #e5e7eb;background:#f9fafb;">
          <h1 style="margin:0;font-size:18px;line-height:1.3;color:#111827;">Potwierdzenie wiadomości</h1>
          <p style="margin:6px 0 0;font-size:14px;color:#6b7280;">Dziękujemy za kontakt z Powiatowym Centrum Pomocy Rodzinie</p>
        </div>
        <div style="padding:16px 24px;">
          <p style="margin:0 0 16px 0;font-size:14px;color:#374151;line-height:1.6;">
            Otrzymaliśmy Twoją wiadomość. Skontaktujemy się z Tobą w najbliższym czasie.
          </p>
          
          <h2 style="margin:20px 0 8px 0;font-size:16px;color:#111827;">Twoja wiadomość</h2>
          <table role="presentation" cellspacing="0" cellpadding="0" style="border-collapse:collapse;width:100%;">
            <tbody>
              ${personTable}
            </tbody>
          </table>
          
          <div style="margin-top:24px;padding:16px;background:#f0f9ff;border:1px solid #bae6fd;border-radius:8px;">
            <p style="margin:0;font-size:14px;color:#0c4a6e;line-height:1.6;">
              <strong>W razie pilnych spraw:</strong><br/>
              Telefon: 123 456 789<br/>
              Email: kontakt@pcpr.example.pl
            </p>
          </div>
        </div>
        <div style="padding:14px 24px;background:#f9fafb;border-top:1px solid #e5e7eb;color:#6b7280;font-size:12px;">
          To jest automatyczne potwierdzenie. Prosimy nie odpowiadać na tę wiadomość.
        </div>
      </div>
    </div>
  </body>
</html>`
}

export function createContactConfirmationEmailTextTemplate({ lines }) {
  return `Potwierdzenie wiadomości

Dziękujemy za kontakt z Powiatowym Centrum Pomocy Rodzinie.

Otrzymaliśmy Twoją wiadomość. Skontaktujemy się z Tobą w najbliższym czasie.

${lines.join("\n")}

W razie pilnych spraw:
Telefon: 123 456 789
Email: kontakt@pcpr.example.pl

To jest automatyczne potwierdzenie. Prosimy nie odpowiadać na tę wiadomość.`
}
