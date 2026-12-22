import "./globals.css";
import Navbar from "@/components/landing/Navbar.jsx";
import RefreshDashboard from "@/components/dashboard/RefreshDashboard.jsx";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "RoadmapAI — Your Personalized Roadmap",
  description: "Create personalized career and skill roadmaps powered by AI.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans`}>
        <Navbar variant="shared" />
          <RefreshDashboard />
        {children}
      </body>
    </html>
  );
}
