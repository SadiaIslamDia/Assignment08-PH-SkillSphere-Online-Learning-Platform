import "./globals.css";

export const metadata = {
  title: "SkillSphere - Online Learning Platform",
  description:
    "Explore courses, view lessons, and enroll in skill-based programs like Web Development, Design, and Marketing.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light">
      <body className="min-h-screen flex flex-col font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
