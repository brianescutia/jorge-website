# FINAL IRON — Google Sheets lead capture (setup)

The "Request a Free Estimate" form posts each submission to a Google Sheet
through a Google Apps Script **web app**. No database, no server, no
credentials in the browser — the `/exec` URL is a public endpoint by design.

---

## 1. Create the Google Sheet

1. Go to <https://sheets.google.com> and create a new spreadsheet.
2. Name it e.g. **Final Iron — Leads**.
3. In the first row, add these column headers (row 1, columns A–H), in order:

   | A | B | C | D | E | F | G | H |
   |---|---|---|---|---|---|---|---|
   | Timestamp | Name | Phone or Email | Type of Service | Job Location | Project Details | Source Page | Status |

   *(The script also creates this header row automatically if the sheet is empty.)*

---

## 2. Add the Apps Script

1. In the sheet, open **Extensions → Apps Script**.
2. Delete any starter code and paste the entire script below.
3. Click **Save** (💾).

```javascript
// FINAL IRON — receives estimate-form submissions and appends a row.
const SHEET_NAME = 'Sheet1'; // change if your tab has a different name

function doPost(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];

    // Ensure header row exists
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Timestamp','Name','Phone or Email','Type of Service',
                       'Job Location','Project Details','Source Page','Status']);
    }

    var p = (e && e.parameter) ? e.parameter : {};
    var timestamp = p._ts || new Date().toISOString();

    sheet.appendRow([
      timestamp,
      p.name     || '',
      p.phone    || '',
      p.service  || '',
      p.location || '',
      p.msg      || '',
      p._source  || '',
      'New Lead'
    ]);

    return json({ result: 'success' });
  } catch (err) {
    return json({ result: 'error', message: String(err) });
  }
}

// Simple GET so you can confirm the deployment is live in a browser.
function doGet() {
  return json({ result: 'ok', service: 'Final Iron lead capture' });
}

function json(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
```

---

## 3. Deploy as a web app

1. In Apps Script, click **Deploy → New deployment**.
2. Click the gear ⚙ next to "Select type" → choose **Web app**.
3. Set:
   - **Description:** Final Iron lead capture
   - **Execute as:** **Me** (your Google account)
   - **Who has access:** **Anyone**
4. Click **Deploy**, then **Authorize access** and approve the permissions
   (Google will warn it's an unverified app — that's normal for your own script).
5. Copy the **Web app URL**. It looks like:
   `https://script.google.com/macros/s/AKfycb.../exec`

> When you later change the script, use **Deploy → Manage deployments →
> edit (pencil) → New version** so the same `/exec` URL keeps working.

---

## 4. Add the endpoint to the website

Open **`config.js`** and paste your URL:

```javascript
const SHEETS_WEBHOOK_URL =
  (typeof window !== "undefined" && window.ENV && window.ENV.GOOGLE_SHEETS_WEBHOOK_URL) ||
  "https://script.google.com/macros/s/AKfycb.../exec"; // ← your URL here
```

That's it. Submitting the form now appends a row with **Status = "New Lead"**.

### If you move to a framework with env vars (Vite/Next/etc.)
Don't hardcode the URL. Instead set it in the environment
(`VITE_GOOGLE_SHEETS_WEBHOOK_URL=...`) and, before `config.js` loads, expose it:

```html
<script>window.ENV = { GOOGLE_SHEETS_WEBHOOK_URL: import.meta.env.VITE_GOOGLE_SHEETS_WEBHOOK_URL };</script>
```

`config.js` already reads `window.ENV.GOOGLE_SHEETS_WEBHOOK_URL` first and
falls back to the hardcoded string.

---

## Testing
- Paste the `/exec` URL into a browser — you should see
  `{"result":"ok","service":"Final Iron lead capture"}`.
- Submit the site form → a new row should appear in the sheet within a second.
- Until a URL is set, the form shows: *"We couldn't send your request. Please
  try again or call Jorge at 661-903-6191."* (so leads are never lost silently).
