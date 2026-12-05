# SkillSwap – A Local Skill Exchange Platform

SkillSwap is an interactive platform where people can offer, learn and trade skills within their local area. Whether it's guitar lessons, language exchange, coding help or yoga training — users can browse listings, see ratings and book sessions with local skill providers.

**Live URL:** https://your-skillswap.netlify.app <!-- replace after deploying -->

## Purpose

To make learning local, personal and affordable by connecting neighbours who want to teach with neighbours who want to learn.

## Key Features

- 🔐 **Firebase Authentication** – email/password signup & login plus Google sign-in
- 🛡️ **Protected routes** – Skill Details and My Profile require login; users are sent back to the page they wanted after logging in
- ✅ **Password validation** – uppercase, lowercase and minimum 6 characters, with an eye toggle to show/hide the password
- 🔁 **Forgot password** – prefills the email typed on the login page, sends a reset email and redirects to Gmail
- 👤 **My Profile** – shows name, email and photo; update name and photo in place with `updateProfile()`
- 🎞️ **Hero slider** with Swiper, plus AOS scroll animations and Animate.css entrances
- 📚 **Skill listings from JSON** – popular skills grid with category filter and "View Details"
- 🗓️ **Book Session form** – success toast and form reset on submit
- ⭐ Extra home sections: **Top Rated Providers**, **How It Works**, **Learner Stories & community stats**
- 📱 Fully responsive (mobile, tablet, desktop) with a minimalist, modern design
- 🔄 SPA-safe reloads on Netlify, Firebase Hosting and Vercel (no 404 on refresh)

## npm Packages Used

| Package | Purpose |
| --- | --- |
| `react`, `react-dom` | UI library |
| `react-router-dom` | Client-side routing |
| `firebase` | Authentication |
| `swiper` | Hero & testimonial sliders |
| `aos` | Scroll animations |
| `animate.css` | Entrance animations |
| `react-hot-toast` | Toast notifications |
| `react-icons` | Icons |
| `tailwindcss`, `postcss`, `autoprefixer` | Styling |
| `vite`, `@vitejs/plugin-react` | Build tooling |

## Run Locally

```bash
git clone <your-repo-url>
cd skillswap
npm install
cp .env.example .env.local   # then fill in your Firebase keys
npm run dev
```

### Environment variables (`.env.local`)

```
VITE_apiKey=
VITE_authDomain=
VITE_projectId=
VITE_storageBucket=
VITE_messagingSenderId=
VITE_appId=
```

## Deployment

1. `npm run build`
2. Deploy the `dist` folder (Netlify reads `public/_redirects`; Firebase uses `firebase.json`).
3. Add your live domain to **Firebase Console → Authentication → Settings → Authorized domains**.
