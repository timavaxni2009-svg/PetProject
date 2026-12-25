import type { NavLink } from "@/types/footer";

export const FOOTER_COLUMNS: NavLink[][] = [
  [
    { label: "Главная", href: "/" },
    { label: "О нас", href: "/about" },
    { label: "Услуги", href: "/services" },
    { label: "Контакты", href: "/contacts" },
  ],
  [
    { label: "Цены и акции", href: "/prices" },
    { label: "Врачи", href: "/doctors" },
    { label: "Отзывы", href: "/reviews" },
  ],
];