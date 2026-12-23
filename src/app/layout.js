import "./globals.css";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteNavbar } from "@/components/layout/SiteNavbar";
import { Toaster } from "sonner";

export const metadata = {
  title: {
    default: "CareSync | Your doctor, one tap away",
    template: "%s | CareSync",
  },
  description:
    "Find verified specialists, explore care departments, and plan your next consultation with CareSync.",
};

export default function RootLayout({ children }) {
  return (
    <html data-scroll-behavior="smooth" lang="en">
      <body className="flex min-h-screen flex-col">
        <SiteNavbar />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <Toaster position="bottom-right" />
      </body>
    </html>
  );
}
