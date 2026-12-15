import Chrome from "@/components/Chrome";
import Hero from "@/components/Hero";
import Studio from "@/components/Studio";
import Work from "@/components/Work";
import About from "@/components/About";
import Tools from "@/components/Tools";
import Folders from "@/components/Folders";
import Reviews from "@/components/Reviews";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import NexoraCaseStudy from "@/components/NexoraCaseStudy";
import GitHubActivity from "@/components/GitHubActivity";

export default function Home() {
  return (
    <>
      <Chrome />
      <main id="main">
        <Hero />
        <Studio />
        <Work />
        <About />
        <Tools />
        <Folders caseStudy={<NexoraCaseStudy />} activity={<GitHubActivity />} />
        <section id="reviews" className="wrap pb-8">
          <Reviews />
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
