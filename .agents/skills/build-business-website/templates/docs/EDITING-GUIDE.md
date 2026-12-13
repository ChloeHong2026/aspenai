# Updating the {{SITE_NAME}} website with ChatGPT

You can change the website's text, prices, team and case studies by
describing the change to ChatGPT. It updates **both English and 中文**, and sends
the change for review. Once it's approved, the website updates by itself within
a few minutes.

You never touch code, and nothing goes live until it's been reviewed.

---

## One-time setup (about 10 minutes)

**You need:** a ChatGPT plan that includes **Codex** (Plus or higher), and a free
GitHub account.

1. **GitHub account** — if you don't have one, sign up free at
   [github.com](https://github.com/signup), then send your GitHub **username** to
   the site owner.
2. **Accept the invitation** — you'll get an email from GitHub inviting you to
   `{{REPO}}`. Click **Accept invitation**.
3. **Connect ChatGPT to the website** —
   1. Go to [chatgpt.com/codex](https://chatgpt.com/codex) (or click **Codex** in the
      ChatGPT sidebar).
   2. Click **Connect to GitHub** and approve access when GitHub asks.
   3. Choose the repository **{{OWNER}}/{{REPO}}**.
   4. If asked to set up an **environment**, open its settings and type
      `npm ci` in the **Setup script** box, then save.

That's it — you only do this once.

---

## Making a change

1. Open [chatgpt.com/codex](https://chatgpt.com/codex) and check the repository
   says **{{REPO}}**.
2. Type what you want changed — in English or 中文 — and click **Code**.
3. Wait a minute or two. ChatGPT shows a summary of what it changed. Read it over.
   Want it different? Just reply, e.g. *"Make the Chinese more formal"*.
4. When you're happy, click **Create PR**.
5. Let the site owner know. Once they approve it, the website updates within a
   few minutes.

### Write requests like this

| Instead of… | Try… |
| --- | --- |
| "Update the prices" | "Change the Premium package price from $1,500 to $1,800" |
| "Fix the bio" | "Update the founder's bio to: '…'" |
| "Add a person" | "Add a team member called Sam, Senior Consultant, with this bio: … (I'll send the photo separately)" |
| "Change the homepage" | "On the home page, change the main heading to '…'" |

### Photos and screenshots

ChatGPT can't add new image files for you. Send new photos or screenshots
to the site owner (say what they're for). For screenshots, **hide names,
salaries and email addresses** first.

---

## Good to know

- **Both languages are always updated.** If you only write English, ChatGPT
  writes the Chinese too — please read it over.
- **Nothing breaks the live site.** Every change is checked automatically and
  reviewed before it goes live.
- Text in `[square brackets]` on the website is placeholder text waiting for
  real content — tell ChatGPT what should go there.
- Stuck? Take a screenshot and send it to the site owner.
