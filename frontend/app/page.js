import Hero from "../components/Hero";
import StatsBar from "../components/StatsBar";
import DepartmentsSection from "../components/DepartmentsSection";
import DoctorsSection from "../components/DoctorsSection";
import WhyChooseUs from "../components/WhyChooseUs";
import AppointmentCTA from "../components/AppointmentCTA";
import Testimonials from "../components/Testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <DepartmentsSection />
      <DoctorsSection />
      <WhyChooseUs />
      <Testimonials />
      <AppointmentCTA />
    </>
  );
}
