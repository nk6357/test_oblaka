import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://oblaka-menu-perm.ng-ogiangtrinh3104.chatgpt.site"),
  title: "Облака — ресторан & бар",
  description: "Меню ресторана «Облака» в Перми.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Облака — меню ресторана & бара",
    description: "Коктейли, вино, крепкий алкоголь и безалкогольные напитки.",
    locale: "ru_RU",
    type: "website",
    images: [{ url: "/og.png", width: 1536, height: 896, alt: "Облака — ресторан и бар" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Облака — меню ресторана & бара",
    description: "Коктейли, вино, крепкий алкоголь и безалкогольные напитки.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
