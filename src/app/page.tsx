import AboutSection from "../components/about";
import MainSection from "../components/main";
import ServicesSection from "../components/services";
import DoctorsSection from "../components/doctors";
import ReviewSection from "../components/review";
import Catalog from "../components/catalog";
import Contact from "../components/contact";
export default function Home() {
  return ( 
    <main>
      <MainSection/>
      <AboutSection/>
      <ServicesSection/>
      <DoctorsSection/>
      <Catalog/>
      <ReviewSection/>
      <Contact/>
    </main>
  );
}