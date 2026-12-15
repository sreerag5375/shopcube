import { Navbar } from "@/components/v2/nav/Navbar";
import { Experience } from "@/components/v2/experience/Experience";
import { Challenges } from "@/components/v2/sections/Challenges";
import { Ecosystem } from "@/components/v2/sections/Ecosystem";
import { Products } from "@/components/v2/sections/Products";
import { Payments } from "@/components/v2/sections/Payments";
import { Growth } from "@/components/v2/sections/Growth";
import { Management } from "@/components/v2/sections/Management";
import { BusinessTypes } from "@/components/v2/sections/BusinessTypes";
import { Onboarding } from "@/components/v2/sections/Onboarding";
import { Proof } from "@/components/v2/sections/Proof";
import { FinalCta } from "@/components/v2/sections/FinalCta";
import { Footer } from "@/components/v2/sections/Footer";

/** Variant 02. Its components live in components/v2. */
export function SiteV2() {
  return (
    <>
      <Navbar />
      <main>
        <Experience />
        <Challenges />
        <Ecosystem />
        <Products />
        <Payments />
        <Growth />
        <Management />
        <BusinessTypes />
        <Onboarding />
        <Proof />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
