import { APP_ROUTES } from "../routes/app.route";
import { iMenu } from "../types/menu.type";

export const MenuData: iMenu[] = [
    {
        label: "Главная",
        uri: `#main`,
    },
    {
        label: "О нас",
        uri: `#about`,
    },
    {
        label: "Услуги",
        uri: `#services`,
    },
    {
        label: "Врачи",
        uri: `#doctors`,
    },
    {
        label: "Цены и акции",
        uri: `#prices`,
    },
    {
        label: "Отзывы",
        uri: `#reviews`,
    },
    {
        label: "Контакты",
        uri: `#contacts`,
    },
];
