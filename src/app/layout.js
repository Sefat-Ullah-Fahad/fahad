import "@fontsource-variable/stack-sans-notch";
import "./globals.css";

// Dynamic & Highly Optimized SEO Metadata
export const metadata = {
  title: {
    default: "Fahad | Full Stack Developer",
    template: "%s | Fahad",
  },
  description:
    "Hi, I'm Fahad, a passionate Full-Stack Web Developer. I love building fast, scalable, and user-friendly web applications from scratch using Next.js, Node.js, and modern tech stacks.",
  keywords: [
    "Fahad",
    "Full Stack Developer",
    "Next.js Developer",
    "React Developer",
    "MERN Stack Developer",
    "UX/UI Designer",
    "Freelance Web Developer Bangladesh",
    "Experivia Developer",
  ],
  authors: [{ name: "Fahad", url: "https://github.com/Sefat-Ullah-Fahad" }],
  creator: "Fahad",
  publisher: "Fahad",
  metadataBase: new URL("https://your-portfolio-domain.com"), // APNAR MAIN DOMAIN EKHANE DIBEN
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "Fahad | Full Stack Web Developer",
    description:
      "Tech-agnostic developer adapting quickly to build fast, scalable web applications. Turning complex logic into smooth user experiences.",
    siteName: "Sefatullah Fahad Portfolio",
    images: [
      {
        url: "https://res.cloudinary.com/dsga4gyw9/image/upload/v1778241339/WhatsApp_Image_2026-05-03_at_8.31.37_PM_nh3ddd.jpg",
        width: 800,
        height: 600,
        alt: "Fahad - Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fahad | Full Stack Developer",
    description: "Building fast, scalable, and secure web applications.",
    images: [
      "https://res.cloudinary.com/dsga4gyw9/image/upload/v1778241339/WhatsApp_Image_2026-05-03_at_8.31.37_PM_nh3ddd.jpg",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F0F1A",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}