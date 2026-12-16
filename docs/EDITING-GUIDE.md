# Update the Aspen Sync website

Edit the English and Simplified Chinese text in `src/content/en.json` and `src/content/zh.json`. Keep the keys and list order aligned. Run `npm run verify` before opening a pull request.

GitHub Actions deploys the site after a merge to `main`.

## Enquiry emails

The contact form prepares an email that the visitor can open in Gmail, Outlook or their default email app. The visitor sends the enquiry from their own account. No form service or deployment variable is required.

The temporary recipient is `hello@aspencareer.com`. Once `hello@aspensync.com.au` can receive mail, update `enquiryEmail` in `src/content/site.ts` and rebuild the site. Check both languages with sample details and confirm the email draft contains the intended recipient, subject and enquiry text.
