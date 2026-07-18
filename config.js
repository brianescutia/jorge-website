/* ============================================================
   FINAL IRON — central business configuration.
   Single source of truth for contact details + the Google Sheets
   webhook. Edit values HERE; the site reads from this object.
   (Plain static site — no bundler. If this project is later moved
   to Vite/Next, read the webhook from an env var instead, e.g.
   import.meta.env.VITE_GOOGLE_SHEETS_WEBHOOK_URL, and assign it
   to SHEETS_WEBHOOK_URL below.)
   ============================================================ */

const businessContact = {
  primary: {
    name: "Jorge",
    phoneDisplay: "661-903-6191",
    phoneHref: "+16619036191",
    email: "jorgefinaliron@gmail.com",
    role: "Estimates & customer inquiries"
  },
  owner: {
    name: "Alex",
    phoneDisplay: "661-349-3777",
    phoneHref: "+16613493777",
    email: "1920alexander@gmail.com",
    role: "Owner"
  },
  serviceArea: "Greater Los Angeles & nearby",
  website: "finaliron.com"
};

/* Google Apps Script web-app URL. Deploy the script in
   GOOGLE_SHEETS_SETUP.md as: Execute as = Me, Who has access = Anyone.
   The /exec URL is a public endpoint by design and holds NO secret
   or credential, so it is safe to keep in front-end code.
   Paste your deployed URL between the quotes: */
const SHEETS_WEBHOOK_URL =
  (typeof window !== "undefined" && window.ENV && window.ENV.GOOGLE_SHEETS_WEBHOOK_URL) ||
  ""; // e.g. "https://script.google.com/macros/s/AKfyc.../exec"

/* Expose on window so the site scripts can read them across files. */
if (typeof window !== "undefined") {
  window.businessContact = businessContact;
  window.SHEETS_WEBHOOK_URL = SHEETS_WEBHOOK_URL;
}
