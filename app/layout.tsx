import "@/app/globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import clsx from "clsx";

export const metadata: Metadata = {
  title: "OWH STUDIO — Film Studio Creativ",
  description:
    "OWH STUDIO este un studio de film din Republica Moldova dedicat producției de filme, emisiuni și evenimente cinematografice inovatoare."
};

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display"
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body"
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro">
      <body className={clsx(poppins.variable, inter.variable, "bg-ink text-white")}>
        <div className="relative min-h-screen overflow-hidden">
          <div className="pointer-events-none absolute inset-0 -z-10 opacity-60">
            <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-primary blur-3xl" />
            <div className="absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-accent blur-3xl" />
          </div>
          <Header />
          <main className="mx-auto w-full max-w-[1120px] px-4 pb-32 pt-36 sm:px-8">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
