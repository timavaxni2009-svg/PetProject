    import { APP_ROUTES } from "../routes/app.route";
    import { iMenu } from "../types/menu.type";
    
    export const MenuData: iMenu[] = [
        {
            label: "Главная",
            uri: APP_ROUTES.HOME(),
        },
        {
            label: "О нас",
            uri: APP_ROUTES.HOME(),
        },
        {
            label: "Услуги",
            uri: APP_ROUTES.HOME(),
        },
        {
            label: "Врачи",
            uri: APP_ROUTES.HOME(),
        },
        {
            label: "Цены и акции",
            uri: APP_ROUTES.HOME(),
        },
        {
            label: "Отзывы",
            uri: APP_ROUTES.HOME(),
        },
        {
            label: "Контакты",
            uri: APP_ROUTES.HOME(),
        },
    ];