/* ==========================================================================
   Ol' Glory site settings — the only file you need to edit to go live.
   Leave a value as "" and the site falls back gracefully.
   ========================================================================== */
window.OG_CONFIG = {

  // Online checkout links, one per flavor.
  // Easiest option: create a Stripe Payment Link for each product
  // (dashboard.stripe.com → Payment Links) and paste the URL here.
  // Empty = the button shows "Online ordering coming soon".
  buyLinks: {
    "citrus": "",
    "mixed-berry-zero": "",
    "mixed-berry": ""
  },

  // "Report for duty" email signup → "Email signups" tab of the same
  // Google Sheet (same Apps Script web app as the request form).
  // Empty = the form shows a "coming soon" note and does NOT save anything.
  newsletterAction: "https://script.google.com/macros/s/AKfycbw486YyLF0OW1hudQYwLuHYx9oCmRsXwWrWxu44AMELJNiwdUjulYqe2eS6X7tHxBWbPg/exec",

  // "Request Ol' Glory near you" form → Google Sheet.
  // Paste the Apps Script web app URL (ends in /exec). Empty = the form
  // shows "Requests open soon" and does NOT save anything.
  interestFormAction: "https://script.google.com/macros/s/AKfycbw486YyLF0OW1hudQYwLuHYx9oCmRsXwWrWxu44AMELJNiwdUjulYqe2eS6X7tHxBWbPg/exec",

  // Where wholesale / retail inquiries go (shown as an email link).
  contactEmail: "drink@olglory.com",

  // Social profiles. Empty links are hidden automatically.
  social: {
    x: "",
    tiktok: "",
    instagram: "",
    facebook: ""
  }
};
