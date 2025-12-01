import type { Metadata } from "next";
import React from "react";
import "antd/dist/reset.css";
import "./globals.css"; 
import "../i18n";

export const metadata: Metadata = {
  title: "Shape Playground Test",
  description: "React Test with Antd + i18next + SCSS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
