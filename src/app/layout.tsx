import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shopify.in | Clone by Arpit",
  description: "A live, responsive Shopify India UI clone made using Next.js and Tailwind CSS",
  icons: {
    icon: "/images/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.1.2/css/all.min.css"
          integrity="sha512-1sCRPdkRXhBV2PBLUdRb4tMg1w2YPf37qatUFeS7zlBy7jJI8Lf4VHwWfZZfpXtYSLy85pkm9GaYVYMfw5BC1A=="
          crossOrigin="anonymous" referrerPolicy="no-referrer" />
      </head>
      <body className="max-w-[1600px] mx-auto font-poppins">
        {children}
      </body>
    </html>
  );
}
