/* Paste the values from Firebase: Project settings > General > Your apps.
   These are safe to be public. Never put your Anthropic key in this file. */
const clevrConfig = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_AUTH_DOMAIN",
  projectId: "PASTE_PROJECT_ID",
  appId: "PASTE_APP_ID",
  contactEmail: "PASTE_CONTACT_EMAIL"
};
if (typeof module !== "undefined") module.exports = clevrConfig;
else globalThis.clevrConfig = clevrConfig;
