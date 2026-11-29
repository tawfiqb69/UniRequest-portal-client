import Faq from "@/components/home/faq";
import FeaturedCategories from "@/components/home/featured-categories";
import Hero from "@/components/home/hero";
import HowItWorks from "@/components/home/how-it-works";
import WhyUse from "@/components/home/why-use";

export const metadata = {
  title: "UniRequest | University Request & Approval Portal",
};

export default function HomePage() {
  return (
    <main>
      <Hero />
      <FeaturedCategories />
      <HowItWorks />
      <WhyUse />
      <Faq />
    </main>
  );
}