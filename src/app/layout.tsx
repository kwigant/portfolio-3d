
import type { Metadata } from "next";
import "../styles/globals.scss";


export const metadata: Metadata = {
  title: "Kirsten Wigant Portfolio",
  description: "Showcase of my work as a Full-Stack Engineer, UX Designer, and Grad Student",
  icons: {
    icon: "/visuals/kw.svg"
  } 
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {  
  return (
    <html lang="en">
      <body>

        {children}
      </body>
    </html>
  );
}
