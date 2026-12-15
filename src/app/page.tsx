import { Navbar } from "@/components/nav/Navbar";
import { Experience } from "@/components/experience/Experience";
import { Challenges } from "@/components/sections/Challenges";
import { Ecosystem } from "@/components/sections/Ecosystem";
import { Products } from "@/components/sections/Products";
import { Payments } from "@/components/sections/Payments";
import { Growth } from "@/components/sections/Growth";
import { Management } from "@/components/sections/Management";
import { BusinessTypes } from "@/components/sections/BusinessTypes";
import { Onboarding } from "@/components/sections/Onboarding";
import { Proof } from "@/components/sections/Proof";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";
import { VariantSwitch } from "@/components/variant/VariantSwitch";

export default function Home() {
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
      <VariantSwitch />
    </>
  );
}
