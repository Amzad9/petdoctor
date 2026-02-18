import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { Testimonials } from "./components/Testimonial";
import Navbar from "./components/navbar";
import { CTA } from "./components/CTA";
import { Partners } from "./components/Partners";
import { Footer } from "./components/Footer";
export default function Home() {
  return (
    <div className="min-h-screen bg-brand-bg text-brand-dark">
      <Navbar />
      <main className="flex flex-col">
        <Hero />
        <Partners />
        <Services />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
