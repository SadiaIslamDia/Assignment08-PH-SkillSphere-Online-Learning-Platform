# SkillSphere - Online Learning Platform

SkillSphere is a beginner-friendly online learning platform built with Next.js App Router, Tailwind CSS, DaisyUI, BetterAuth, and MongoDB Atlas. Users can explore skill-based courses in Web Development, Design, Marketing, and Data Science, search courses by title, view protected course curricula, and manage their profile.

## Live URL

- Live Site: `https://your-vercel-app-url.vercel.app` (Update after deploying to Vercel)

## Key Features

- **Responsive Layout**: Persistent Navbar and Footer with mobile menu, Terms & Conditions, and Privacy Policy pages.
- **Home Page**:
  - Hero Slider powered by **Swiper**
  - Top 3 **Popular Courses** sorted by rating
  - **Trending Courses** section
  - **Learning Tips** (study techniques & time management)
  - **Top Instructors** showcase
- **All Courses & Search**: Browse all 8 courses and search by title (case-insensitive) with a `"No course found"` empty state.
- **Authentication (BetterAuth + MongoDB Atlas)**:
  - Email/Password login and registration (`autoSignIn: false`)
  - Google OAuth login
  - Return-path redirect support for protected routes
- **Protected Routes**:
  - Course Details (`/courses/[id]`) with full curriculum
  - My Profile (`/my-profile`) and Update Information (`/my-profile/update`) using BetterAuth `updateUser`
- **User Experience**: Toast notifications, loading indicator, custom 404 not-found page, and warm orange theme.

## npm Packages Used

- `next` (App Router)
- `react` & `react-dom`
- `tailwindcss` & `daisyui`
- `better-auth`
- `mongodb`
- `swiper`
- `react-hot-toast`

## Getting Started Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/SadiaIslamDia/Assignment08-PH-SkillSphere-Online-Learning-Platform.git
   cd Assignment08-PH-SkillSphere-Online-Learning-Platform
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file in the root directory (see `.env.example`):
   ```env
   MONGODB_URI=your_mongodb_atlas_connection_string
   BETTER_AUTH_SECRET=your_random_32_char_secret
   BETTER_AUTH_URL=http://localhost:3000
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

## Deployment on Vercel

1. Push the repository to GitHub.
2. Import the project in **Vercel** and add all environment variables from `.env.example` (set `BETTER_AUTH_URL` to your Vercel deployment URL).
3. In **MongoDB Atlas**, allow network access (`0.0.0.0/0` or Vercel IP ranges).
4. In **Google Cloud Console**, add the authorized redirect URI:
   `https://your-vercel-app-url.vercel.app/api/auth/callback/google`
