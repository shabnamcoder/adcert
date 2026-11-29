# Advanced CERT Canada website

Next.js site with all content managed in Sanity.

- **Website:** `/`
- **Dashboard (Sanity Studio):** `/studio`. Edit any text or image here. Open **Live Preview** to see the site update as you type, and click any element on the page to jump to its field.

## Environment variables (Vercel → Settings → Environment Variables)

| Name | Value |
|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | `84wtnabs` |
| `NEXT_PUBLIC_SANITY_DATASET` | `production` |
| `SANITY_API_READ_TOKEN` | A Sanity token with **Viewer** rights (sanity.io/manage → API → Tokens) |

## Local development

```
npm install
npm run dev
```
