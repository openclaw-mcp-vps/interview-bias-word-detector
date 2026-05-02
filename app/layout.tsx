import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Interview Bias Detector – Flag Biased Language in Real-Time",
  description: "Real-time audio transcription and bias detection for job interviews. Protect your company from discrimination lawsuits."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="98535c0c-868c-4f1b-b272-c593458f6785"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
