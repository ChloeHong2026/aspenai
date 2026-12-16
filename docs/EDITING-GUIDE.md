# Update the Aspen Sync website

Edit the English and Simplified Chinese text in `src/content/en.json` and `src/content/zh.json`. Keep the keys and list order aligned. Run `npm run verify` before opening a pull request.

GitHub Actions deploys the site after a merge to `main`.

## Enquiry emails

The contact form prepares an email that the visitor can open in Gmail, Outlook or their default email app. The visitor sends the enquiry from their own account. No form service or deployment variable is required.

The recipient is `hello@aspensync.com.au`. To change it, update `enquiryEmail` in `src/content/site.ts` and rebuild the site. The contact pages, footer and email drafts use that address. Check both languages with sample details and confirm the email draft contains the intended recipient, subject and enquiry text.
