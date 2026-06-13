import "./globals.css";
import ThemeToggle from "./components/ThemeToggle";
import { Toaster } from "react-hot-toast";

export const metadata = {
  metadataBase: new URL("https://jumtrack.vercel.app"),
  title: "Jumtrack",
  description: "Track the prices of your Jumia products easily and get notified when they change.",
  keywords: ["Jumia tracker", "price alert", "product tracking", "Jumtrack"],
  openGraph: {
    title: "Jumtrack",
    description: "Track the prices of your Jumia products easily and get notified when they change.",
    url: "https://jumtrack.vercel.app",
    siteName: "Jumtrack",
    images: [
      {
        url: "/jumtrack.png",
        width: 1200,
        height: 630,
        alt: "Jumtrack - Jumia Product Price Tracker"
      },
    ],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Jumtrack",
    description: "Track the prices of your Jumia products easily and get notified when they change.",
    images: ["/jumtrack.png"]
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" >
      <body
        className=""
      >
        {/* <div className="fixed p-4 bottom-2.5 right-0">
          <ThemeToggle />
        </div> */}
        {children}
        <Toaster position="top-right" reverseOrder={false} />
      </body>
    </html>
  );
}
