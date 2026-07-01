import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { FeaturedRoutes } from "@/components/sections/featured-routes";
import { Features } from "@/components/sections/features";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <FeaturedRoutes />
        <Features />
      </main>
      <Footer />
    </>
  );
}
