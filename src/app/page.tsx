import Header from "@/components/Header";
import Hero from "@/components/Hero";
import LeadMagnet from "@/components/LeadMagnet";
import FlagshipCourses from "@/components/FlagshipCourses";
import Roadmap from "@/components/Roadmap";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <LeadMagnet />
        <FlagshipCourses />
        <Roadmap />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
