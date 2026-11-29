
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import OurProposal from "@/components/OurProposal";
import Languages from "@/components/Languages";
import Experience from "@/components/Experience";
import CTA from "@/components/CTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
    return (
        <main className="min-h-screen overflow-hidden bg-[#F5F7FC] pt-24 lg:pt-28">
            <Header />
            <Hero />
            <OurProposal />
            <Languages />
            <Experience />
            <CTA />
            <Contact />
            <Footer />
        </main>
    );
}
''