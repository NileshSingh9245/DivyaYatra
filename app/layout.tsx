import type { Metadata } from "next";
import { Poppins, Hind } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { getUser, getUserProfile } from "@/lib/auth";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const hind = Hind({
  variable: "--font-hind",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Divya Yatra - Holy Pilgrimages & Tours",
  description: "Join us for sacred pilgrimages to holy places across India. Safe, comfortable, and spiritually enriching tours.",
  keywords: "pilgrimage, holy places, india tours, spiritual journey, char dham, temples",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getUser()
  const profile = user ? await getUserProfile() : null

  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${poppins.variable} ${hind.variable} antialiased`}
      >
        <div className="flex min-h-screen flex-col">
          <Navbar user={user} profile={profile} />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
        <Toaster />
      </body>
    </html>
  );
}
