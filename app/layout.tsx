import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://raj-soni.dev"),
  title: "Raj Soni | DevOps, Cloud & Linux Administrator",
  description:
    "Premium portfolio and consulting website for Raj Soni, a DevOps engineer specializing in AWS, Linux administration, CI/CD, deployments, migrations, and server management.",
  keywords: [
    "Raj Soni",
    "DevOps Engineer",
    "Cloud Engineer",
    "Linux Administrator",
    "AWS Consultant",
    "Server Management",
    "Website Deployment",
    "DevOps Consultant",
  ],
  openGraph: {
    title: "Raj Soni | DevOps, Cloud & Linux Administrator",
    description:
      "AWS, Linux, CI/CD, website deployment, ecommerce, migrations, and server management consulting.",
    url: "https://raj-soni.dev",
    siteName: "Raj Soni Portfolio",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
