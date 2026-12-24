import { Suspense } from "react";
import { HeartPulse } from "lucide-react";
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
        <Suspense
          fallback={
            <header className="border-b border-[#f1e8f0] bg-white">
              <div className="site-container flex min-h-[76px] items-center gap-2 text-xl font-extrabold tracking-[-0.05em] text-plum">
                <HeartPulse aria-hidden="true" size={22} />
                CareSync
              </div>
            </header>
          }
        >
          <SiteNavbar />
        </Suspense>
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <Toaster position="bottom-right" />
      </body>
    </html>
  );
}
