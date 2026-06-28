import "./globals.css";
import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import Provider from "./provider";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  title: "QA.ai",
  description: "Agentic Automated Testing platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider afterSignOutUrl="/">
      <html lang="en">
        <body style={{ margin: 0, padding: 0 }}>

          <Provider>
            {children}
          </Provider>

          <Toaster />

        </body>
      </html>
    </ClerkProvider>
  );
}