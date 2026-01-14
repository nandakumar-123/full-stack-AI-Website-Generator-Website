import type { Metadata } from "next";
import { Outfit, Geist, Geist_Mono } from "next/font/google"; // ✅ import fonts properly
import "./globals.css";
import { UserDetailProvider } from "@/context/UserDetailContext";
import {
  ClerkProvider,
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";
import { Toaster } from "sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CraftlyAI",
  description: "Create stunning websites instantly with CraftlyAI.",
};

const outfit = Outfit({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body
          className={`${geistSans.variable} ${geistMono.variable} ${outfit.className} antialiased`}
        >
          <UserDetailProvider>
            {children}
            <Toaster />
          </UserDetailProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
