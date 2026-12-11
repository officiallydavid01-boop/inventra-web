
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import HowItWorks from "../components/HowItWorks";
import ProductShowcase from "../components/ProductShowcase";
import FAQ from "../components/FAQ";
<p style={{ textAlign: "center", padding: "20px", color: "#67d5ff" }}>
  INVENTRA DEPLOYMENT TEST
</p>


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
