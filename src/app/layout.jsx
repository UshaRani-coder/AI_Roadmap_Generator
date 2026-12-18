import "./globals.css";
import Navbar from "@/components/landing/Navbar.jsx";
import RefreshDashboard from "@/components/dashboard/RefreshDashboard.jsx";

export const metadata = {
  title: "RoadmapAI — Your Personalized Roadmap",
  description: "Create personalized career and skill roadmaps powered by AI.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar variant="shared" />
          <RefreshDashboard />
        {children}
      </body>
    </html>
  );
}
