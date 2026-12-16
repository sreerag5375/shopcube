import { Navbar } from "@/components/v1/nav/Navbar";
import { Hero } from "@/components/v1/hero/Hero";
import { OrderFlow } from "@/components/v1/sections/OrderFlow";
import { Ecosystem } from "@/components/v1/sections/Ecosystem";
import { Products } from "@/components/v1/sections/Products";
import { Loyalty } from "@/components/v1/sections/Loyalty";
import { Management } from "@/components/v1/sections/Management";
import { FoodSafety } from "@/components/v1/sections/FoodSafety";
import { Roles } from "@/components/v1/sections/Roles";
import { Standard } from "@/components/v1/sections/Standard";
import { BusinessTypes } from "@/components/v1/sections/BusinessTypes";
import { Partners } from "@/components/v1/sections/Partners";
import { Pricing } from "@/components/v1/sections/Pricing";
import { Faq } from "@/components/v1/sections/Faq";
import { FinalCta } from "@/components/v1/sections/FinalCta";
import { Footer } from "@/components/v1/sections/Footer";

/** Variant 01. Its components live in components/v1. */
export function SiteV1() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <OrderFlow />
        <Ecosystem />
        <Products />
        <Loyalty />
        <Management />
        <FoodSafety />
        <Roles />
        <Standard />
        <BusinessTypes />
        <Partners />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
