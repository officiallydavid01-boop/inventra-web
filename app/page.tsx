
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import HowItWorks from "../components/HowItWorks";
import ProductShowcase from "../components/ProductShowcase";

export default function Home() {
  return (
    <main className="app-background">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <ProductShowcase />
    </main>
  );
}
