# MAHIM_MIR — Developer Portfolio

Personal portfolio for **Mahim Hussain Mir** (`MAHIM_MIR`), Full Stack Developer based in Vadodara, Gujarat, India.

Built with React, Vite, Tailwind CSS v4, Motion for React (`motion/react`), Lucide React, and a Vercel Serverless Resend API for contact form delivery.

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file from `.env.example` and add your Resend API key:
   ```env
   RESEND_API_KEY=re_your_api_key_here
   CONTACT_FROM_EMAIL=onboarding@resend.dev
   CONTACT_TO_EMAIL=mahimhussain444@gmail.com
   ```
3. Start the dev server (includes local `/api/contact` middleware):
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

## Deployment (GitHub + Vercel)

1. Push this repository to GitHub (`origin main`).
2. Import the repository in **Vercel**.
3. Add `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL` in **Vercel Project Settings → Environment Variables**.
4. Deploy — Vercel automatically serves the Vite frontend and `api/contact.js` serverless endpoint.

## Quick Git Rollback Reference

- Check file changes: `git status`
- View commit history: `git log --oneline`
- Discard unsaved edits to a file: `git restore <file>`
- Revert a committed change safely: `git revert <commit-hash>`
