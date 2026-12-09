import { Menu } from "./widgets/header";
import { Header } from "./widgets/header";
import AboutSection from "../components/about";
import MainSection from "../components/main";
export default function Home() {
  return ( 
    <main>
      <MainSection/>
      <AboutSection/>
    </main>
  );
}