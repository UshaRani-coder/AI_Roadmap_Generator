import "./globals.css";
import Navbar from "@/components/landing/Navbar.jsx";
import RefreshDashboard from "@/app/dashboard/RefreshDashboard.js";

export const metadata = {
  title: "RoadmapAI — Your Personalized Roadmap",
  description: "Create personalized career and skill roadmaps powered by AI.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
          <RefreshDashboard />
        {children}
      </body>
    </html>
  );
}
