import React from "react";

import VideoSection from "../components/VideoSection";
import AboutSection from "../components/AboutSection";
import StatsSection from "../components/StatsSection";
import GoogleReviewSlider from "../components/GoogleReviewSlider";
import AcademicSection from "../components/AcademicSection";
import CampusLife from "../components/CampusLife";
import AdmissionForm from "../components/AdmissionForm";
import MapSection from "../components/MapSection";

export default function Home() {
  return (
    <>
      <VideoSection />
      <AboutSection />
      <AdmissionForm />
      <StatsSection />
      <AcademicSection />
      <CampusLife />
      <GoogleReviewSlider />
      <MapSection/>
    </>
  );
}
