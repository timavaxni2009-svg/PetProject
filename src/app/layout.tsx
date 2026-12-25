import { Header } from "./widgets/header";
import { Menu } from "./widgets/header";
import "./globals.css";
import Footer from "./widgets/footer/footer";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <Header>
          <Menu/>
        </Header>
        {children}
        <Footer/>
      </body>
    </html>
  );
}