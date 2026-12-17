import AboutSection from "../components/about";
import MainSection from "../components/main";
import ServicesSection from "../components/services";
import DoctorsSection from "../components/doctors";
export default function Home() {
  return ( 
    <main>
      <MainSection/>
      <AboutSection/>
      <ServicesSection/>
      <DoctorsSection/>
    </main>
  );
}