# Sujith Mudakala — Candidate Information Report (CIR) Portfolio

Interactive Credit Bureau / Analytics Dashboard portfolio built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Recharts**, and **Lucide React**.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Resume PDF Setup

Drop your PDF resume at:

```text
public/Sujith_Mudakala_Resume.pdf
```

If the file is not present yet, the **Download PDF / Download Resume** button displays a fallback modal allowing visitors to save/print the interactive report or request the PDF via email.

## Content Editing

All portfolio data lives in a single typed file:

- `src/data/portfolioData.ts`

## Optional Formspree Contact Integration

The Soft Enquiry form works out of the box with zero backend dependencies (generating a confirmation Control ID and a pre-filled `mailto:` dispatch). To also post submissions directly to Formspree, set:

```bash
NEXT_PUBLIC_FORMSPREE_ID=your_formspree_id
```

## Deploy to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the repository in Vercel (`Next.js` preset auto-detected).
3. Deploy with zero required environment variables or database setup.
