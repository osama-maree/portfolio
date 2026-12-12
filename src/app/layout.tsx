import type { Metadata } from "next";
import { JetBrains_Mono, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

const title = "Osama Maree | Software Engineer";
const description =
  "Software engineer building full-stack web apps with React, TypeScript, Node and Python, MCP servers for AI agents, and the automated tests behind them.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};

// Runs before the first paint: applies a saved theme, and sets up the scroll reveals. Reveals start hidden only when
// IntersectionObserver exists to show them again, and the observer is plain DOM code, so it doesn't wait on React.
const beforePaint = `(function(){var d=document.documentElement;try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")d.setAttribute("data-theme",t)}catch(e){}if(!("IntersectionObserver" in window))return;d.classList.add("js");document.addEventListener("DOMContentLoaded",function(){var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.setAttribute("data-shown","");o.unobserve(e.target)}})},{rootMargin:"0px 0px -10% 0px"});document.querySelectorAll(".reveal").forEach(function(n){o.observe(n)})})})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${schibsted.variable} ${jetbrains.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: beforePaint }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
