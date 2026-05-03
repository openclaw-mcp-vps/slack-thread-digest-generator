import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Slack Thread Digest Generator",
  description: "Convert long Slack threads into digestible summaries with action items, decisions, and key points."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e1c59009-449b-431a-a881-8de201f8d581"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
