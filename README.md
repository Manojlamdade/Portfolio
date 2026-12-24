# Manoj Lamdade — Developer Portfolio

A futuristic 3D glassmorphism personal portfolio built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

## Features

- Fully responsive across desktop, laptop, tablet, Android, and iPhone
- Glassmorphism UI with animated 3D background, custom desktop cursor, and reduced-motion support
- Centralized configuration in `src/config/portfolioConfig.ts`
- Interactive project cards with editable GitHub / Live Demo URLs (`Coming Soon` when unset)
- Animated education timeline and leadership metric counters
- Certification cards with upload and preview support
- Built-in resume PDF preview and direct download (`public/Manoj_Lamdade_Resume.pdf`)
- Validated `mailto:` contact form and direct social/contact links

## Local Development

```powershell
# Install dependencies
npm.cmd install

# Start dev server (use npm run dev if PowerShell execution policy allows it)
npm.cmd run dev

# Type-check and build for production
npm.cmd run build

# Preview the production build locally
npm.cmd run preview
```

## Updating Personal Content

- **Profile details, social links, skills, projects, education, experience**: edit `src/config/portfolioConfig.ts`
- **Profile photo**: replace `public/images/manoj-profile.jpeg` (keep the same filename)
- **Resume PDF**: replace `public/Manoj_Lamdade_Resume.pdf` (keep the same filename)

## Deploying to Vercel via GitHub

> **Note:** Git is not pushed yet. When you are ready to deploy:

1. **Create a new repository on GitHub** (e.g., `manoj-portfolio`).
2. **Initialize Git and push from this folder** (install Git from https://git-scm.com if not installed):
   ```powershell
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin https://github.com/Manojlamdade/<your-repo-name>.git
   git push -u origin main
   ```
3. **Import into Vercel**:
   - Go to https://vercel.com/new and sign in with GitHub.
   - Select your repository.
   - Vercel automatically detects **Vite** using `vercel.json` (`buildCommand: npm run build`, `outputDirectory: dist`).
   - Click **Deploy**.

Every future `git push` to `main` will automatically rebuild and redeploy your portfolio.
