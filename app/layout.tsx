import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mark Xiong — Notes",
  description:
    "Portfolio of Mark Xiong — entrepreneur, builder, and producer — presented as an Apple Notes library.",
  icons: {
    icon: "/icon.svg",
  },
};

// Applies the persisted/system theme before first paint to avoid a flash.
const themeBootstrap = `(function(){try{var t=localStorage.getItem("mark-notes-theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}var e=document.documentElement;e.dataset.theme=t;e.style.colorScheme=t}catch(x){document.documentElement.dataset.theme="light"}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body className="antialiased">{children}</body>
      <Analytics />
    </html>
  );
}
