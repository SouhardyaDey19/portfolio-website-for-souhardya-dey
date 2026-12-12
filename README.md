# Souhardya Dey — Portfolio Website

Personal portfolio website for **Souhardya Dey**, an aspiring AI/ML Engineer and Computer Science & Engineering (AI & ML) student at Brainware University.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack) & React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 & `tw-animate-css`
- **Animations & Icons:** Framer Motion, Lucide React
- **Analytics:** `@vercel/analytics` (production)
- **Package Manager:** `pnpm`

## Features & Sections

- **Hero & Navigation (`#home`)** — Interactive intro, typing role indicator, social links, and quick resume download.
- **About (`#about`)** — Background overview and neural network visual.
- **Skills (`#skills`)** — Programming languages and AI/ML tools & technologies.
- **Projects (`#projects`)** — Flagship project spotlight (**VooDo — AI Tech Support Agent**) alongside additional projects.
- **Education (`#education`)** — B.Tech in Computer Science and Engineering (AI & ML) at Brainware University.
- **Achievements (`#achievements`)** — Certifications, hackathons, workshops, and academic milestones.
- **GitHub Activity (`#github`)** — Live public profile stats and recent repositories fetched from the GitHub API for `@SouhardyaDey19`.
- **Resume (`#resume`)** — Resume highlights with direct PDF download (`/resume.pdf`) and in-browser view.
- **Contact (`#contact`)** — Server-action contact form backed by Resend, plus direct contact channels.

## Getting Started

1. **Install dependencies:**

   ```bash
   pnpm install
   ```

2. **Run the development server:**

   ```bash
   pnpm dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Build for production:**

   ```bash
   pnpm build
   pnpm start
   ```

## Configuration

- **Site content & links:** Edit [`lib/site-config.ts`](lib/site-config.ts) to update profile details, skills, projects, education, achievements, or `resumeUrl`.
- **Resume PDF:** Stored at [`public/resume.pdf`](public/resume.pdf).
- **Contact form (optional):** Set the following environment variables in `.env.local` to enable email delivery via [Resend](https://resend.com):

  ```env
  RESEND_API_KEY=your_resend_api_key
  CONTACT_TO_EMAIL=your_receiving_email
  CONTACT_FROM_EMAIL=Portfolio <onboarding@resend.dev>
  ```

## Project Structure

```text
├── app/
│   ├── actions/contact.ts    # Server action for contact form submissions
│   ├── globals.css           # Theme tokens and Tailwind CSS v4 setup
│   ├── layout.tsx            # Root layout, fonts, and metadata
│   └── page.tsx              # Main portfolio page sections
├── components/               # Section and UI components
├── lib/
│   ├── site-config.ts        # Centralized portfolio data and links
│   └── utils.ts
└── public/
    ├── projects/             # Project preview images
    └── resume.pdf            # Downloadable resume PDF
```

## License

© 2026 Souhardya Dey. All rights reserved.
