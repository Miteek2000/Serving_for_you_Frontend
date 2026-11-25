import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { CatalogProvider } from "@/features/catalog";
import { PayoutProvider } from "@/features/payout";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Serving for You",
  description: "Mayoreo y distribución de repostería",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <CatalogProvider>
          <PayoutProvider>{children}</PayoutProvider>
        </CatalogProvider>
      </body>
    </html>
  );
}