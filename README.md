# Versalo

One-page landing page for Versalo, a fictional product that translates a Shopify store into 30 languages in one click.

Styles, script, and images live in `asset/`. No build step, no web fonts, and no third-party scripts, so it stays fast on a phone.

## Run locally

```powershell
python -m http.server 4173
```

Open http://127.0.0.1:4173

## Signup behavior

- An empty name shows “Enter your name.” under the name field.
- An invalid email shows “Enter a valid email.” under the email field.
- A valid name and email shows a success message without reloading, and runs `window.dataLayer.push({event: "generate_lead", plan: "starter"})`.
