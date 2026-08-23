import { Hero } from "@/components/home/Hero";
import { AudienceEntry } from "@/components/home/AudienceEntry";
import { RegionBanner } from "@/components/home/RegionBanner";
import { Philosophy } from "@/components/home/Philosophy";
import { PainPoints } from "@/components/home/PainPoints";
import { Services } from "@/components/home/Services";
import { CaseExamplesPreview } from "@/components/home/CaseExamplesPreview";
import { SellerPitch } from "@/components/home/SellerPitch";
import { BuyerPitch } from "@/components/home/BuyerPitch";
import { AreaPreview } from "@/components/home/AreaPreview";
import { ProcessSteps } from "@/components/ProcessSteps";
import { TrustReasons } from "@/components/home/TrustReasons";
import { FaqPreview } from "@/components/home/FaqPreview";
import { AboutPreview } from "@/components/home/AboutPreview";
import { FinalCta } from "@/components/FinalCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AudienceEntry />
      <RegionBanner />
      <Philosophy />
      <PainPoints />
      <Services />
      <CaseExamplesPreview />
      <SellerPitch />
      <BuyerPitch />
      <AreaPreview />
      <ProcessSteps />
      <TrustReasons />
      <FaqPreview />
      <AboutPreview />
      <FinalCta />
    </>
  );
}
