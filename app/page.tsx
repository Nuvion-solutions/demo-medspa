import type { Metadata } from "next";
import Hero from "@/components/hero/hero";
import TreatmentsPreview from "@/components/sections/treatments-preview";
import AIFeaturesShowcase from "@/components/sections/ai-features-showcase";
import SkinAnalysisWidget from "@/components/ai/skin-analysis-widget";
import ConsultationQuiz from "@/components/ai/consultation-quiz";
import ResultsGallery from "@/components/sections/results-gallery";
import Testimonials from "@/components/sections/testimonials";
import BookingWidget from "@/components/ai/booking-widget";
import BookingCTA from "@/components/sections/booking-cta";

export const metadata: Metadata = {
  title: "Lumina Aesthetics — The Future of You | Miami Med Spa",
  description:
    "Ultra-luxury aesthetic medicine powered by AI. Miami's most advanced skin clinic offering injectables, laser treatments, IV therapy, and personalized skincare in Brickell.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TreatmentsPreview />
      <AIFeaturesShowcase />
      <SkinAnalysisWidget />
      <ConsultationQuiz />
      <ResultsGallery />
      <Testimonials />
      <BookingWidget />
      <BookingCTA />
    </>
  );
}
