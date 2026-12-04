import { Menu } from "./widgets/header";
import { Header } from "./widgets/header";
import MainSection from "../components/main";
import AboutSection from "../components/about";
export default function Home() {
  return ( 
    <main>
      <Header>
        <Menu/>
      </Header>
      <MainSection/>
      <AboutSection/>
    </main>
  );
}