// Ensure matching folder name (e.g., all files in 'components' folder)
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import Portfolio from "../components/Portfolio";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import GrowthSection from "../components/GrowthSection";
import FAQSection from "../components/FAQSection";
import Industries from "../components/Industries";


function Home() {
  return (

    <>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <GrowthSection />
      <Industries />
      <Portfolio />
      <Testimonials />
      <FAQSection />
      <Contact />
      <Footer />
    </>
  );
}

export default Home;