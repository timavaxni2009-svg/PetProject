import { Header } from "./widgets/header";
import { Menu } from "./widgets/header";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <Header>
          <Menu/>
        </Header>
        {children}
      </body>
    </html>
  );
}