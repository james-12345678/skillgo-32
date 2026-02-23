import Footer from "@/components/Footer";
import PageNavigation from "@/components/PageNavigation";
import AdultForensicAuditorHero from "@/components/sections/AdultTwinHero";
import AdultForensicAuditorWhy from "@/components/sections/AdultTwinWhy";
import AdultForensicAuditorHowItWorks from "@/components/sections/AdultTwinHowItWorks";
import AdultForensicAuditorTargetAudience from "@/components/sections/AdultTwinTargetAudience";
import AdultForensicAuditorCourseDisciplines from "@/components/sections/AdultTwinCourseDisciplines";
import AdultForensicAuditorWhyDifferent from "@/components/sections/AdultTwinWhyDifferent";

const AdultForensicAuditor = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Page Navigation */}
      <div className="container mx-auto px-4 pt-6">
        <PageNavigation
          fallbackPath="/"
          showNext={true}
          nextPath="/products/enterprise-forensic-auditor"
          nextLabel="Professional Forensic Auditor"
        />
      </div>

      <AdultForensicAuditorHero />

      <AdultForensicAuditorWhy />

      <AdultForensicAuditorHowItWorks />

      <AdultForensicAuditorTargetAudience />

      <AdultForensicAuditorCourseDisciplines />

      <AdultForensicAuditorWhyDifferent />

      <Footer />
    </div>
  );
};

export default AdultForensicAuditor;
