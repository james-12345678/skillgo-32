import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Footer from "@/components/Footer";
import PageNavigation from "@/components/PageNavigation";
import StudentEnrollmentForm from "@/components/StudentEnrollmentForm";
import StudentForensicAuditorHero from "@/components/sections/StudentTwinHero";
import StudentForensicAuditorWhatMakesSpecial from "@/components/sections/StudentTwinWhatMakesSpecial";
import StudentForensicAuditorHowItWorks from "@/components/sections/StudentTwinHowItWorks";
import StudentForensicAuditorTargetSchools from "@/components/sections/StudentTwinTargetSchools";
import StudentForensicAuditorWhyStartEarly from "@/components/sections/StudentTwinWhyStartEarly";
import StudentForensicAuditorFinalCTA from "@/components/sections/StudentTwinFinalCTA";

const StudentForensicAuditor = () => {
  const [showEnrollmentForm, setShowEnrollmentForm] = useState(false);
  return (
    <div className="min-h-screen bg-background">
      {/* Page Navigation */}
      <div className="container mx-auto px-4 pt-6">
        <PageNavigation
          fallbackPath="/"
          showNext={true}
          nextPath="/products/adult-forensic-auditor"
          nextLabel="University Students"
        />
      </div>

      <StudentForensicAuditorHero onEnrollClick={() => setShowEnrollmentForm(true)} />

      <StudentForensicAuditorWhatMakesSpecial />

      <StudentForensicAuditorHowItWorks />

      <StudentForensicAuditorTargetSchools />

      <StudentForensicAuditorWhyStartEarly />

      <StudentForensicAuditorFinalCTA onEnrollClick={() => setShowEnrollmentForm(true)} />

      <Footer />

      {/* Student Enrollment Form Dialog */}
      <Dialog open={showEnrollmentForm} onOpenChange={setShowEnrollmentForm}>
        <DialogContent className="sm:max-w-6xl max-h-[95vh] overflow-y-auto p-0">
          <DialogHeader className="sr-only">
            <DialogTitle>Student Forensic Auditor Enrollment</DialogTitle>
            <DialogDescription>
              Start your AI Forensic Auditor training journey today
            </DialogDescription>
          </DialogHeader>
          <div className="p-6">
            <StudentEnrollmentForm />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default StudentForensicAuditor;
