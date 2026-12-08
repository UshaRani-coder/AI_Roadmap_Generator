import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import HowItWorks from "@/components/landing/HowItWorks.jsx";
import HashCleaner from "@/components/landing/HashCleaner.jsx";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HashCleaner />
        <Hero />
        <HowItWorks />
      </main>
    </>
  );
}
