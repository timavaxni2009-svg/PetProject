    import { APP_ROUTES } from "../routes/app.route";
    import { sMenu } from "../types/services.data";
    import Image from "next/image";
    
    export const ServicesData: sMenu[] = [
        {
            img: <Image 
                    width={100} 
                    height={100} 
                    className="h-auto object-cover" 
                    src={'/services1.svg'}/>, 
            label: "Первый шаг к ровным зубам и красивой улыбке.",
        },
        {
            img: <Image 
                    width={70} 
                    height={100} 
                    className="h-auto object-cover" 
                    src={'/services2.svg'}/>,
            label: "Безболезненно, качественно, комфортно.",
        },
        {
            img: <Image 
                    width={100} 
                    height={100} 
                    className="h-auto object-cover" 
                    src={'/services3.svg'}/>, 
            label: "Оперции по сохранению и удалению зубов.",

        },
        {
            img: <Image 
                    width={70} 
                    height={100} 
                    className="h-auto object-cover" 
                    src={'/services4.svg'}/>,
            label: "Комплексное консультирование и восстановление зубных рядов.",

        },
        {
            img: <Image
                    width={100} 
                    height={100} 
                    className="h-auto object-cover" 
                    src={'/services5.svg'}/>, 
            label: "Бережное снятие зубных отложений современными методиками.",

        },
        {
            img: <Image
                    width={70} 
                    height={100} 
                    className="h-auto object-cover" 
                    src={'/services6.svg'}/>, 
            label: "Профессиональное отбеливание зубов.",

        },
    ];