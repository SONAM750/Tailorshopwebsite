import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Highlights from "./components/Highlights";
import Designs from "./components/Designs";
import Pricing from "./components/Pricing";
import WomenShirt from "./components/WomenShirt";
import WhyChooseUs from "./components/WhyChooseUs";
import OfferBanner from "./components/OfferBanner";
import About from "./components/About";
import HowItWorks from "./components/HowItWorks";
import InstagramSection from "./components/InstagramSection";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Highlights />
        <Pricing />
        <Designs />
        <WomenShirt />
        <WhyChooseUs />
        <OfferBanner />
        <About />
        <HowItWorks />
        <InstagramSection />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default App;
