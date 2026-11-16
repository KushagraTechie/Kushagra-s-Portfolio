import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import SiteShell from "./components/site-shell";

export const metadata: Metadata = {
  title: "Kushagra Bajpai — Full-Stack Developer",
  description:
    "Selected software projects, studies, and field notes from Kushagra Bajpai, a computer science student and full-stack developer.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-theme="light">
      <body><SiteShell>{children}</SiteShell></body>
    </html>
  );
}
