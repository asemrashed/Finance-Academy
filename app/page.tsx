import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/home/hero-section"
import { TrustedCompanies } from "@/components/home/trusted-companies"
import { FeaturedCourses } from "@/components/home/featured-courses"
import { LearningCategories } from "@/components/home/learning-categories"
import { StatsSection } from "@/components/home/stats-section"
import { FeaturesSection } from "@/components/home/features-section"
import { InstructorsSection } from "@/components/home/instructors-section"
import { TestimonialsSection } from "@/components/home/testimonials-section"
import { AppDownloadSection } from "@/components/home/app-download-section"
import { CTABanner } from "@/components/home/cta-banner"
import { FreeMasterclass } from "@/components/home/free-masterclass"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <TrustedCompanies />
        <FeaturedCourses />
        <LearningCategories />
        <FreeMasterclass />
        <FeaturesSection />
        <StatsSection />
        <InstructorsSection />
        <TestimonialsSection />
        <AppDownloadSection />
        <CTABanner />
      </main>
      <Footer />
    </div>
  )
}
