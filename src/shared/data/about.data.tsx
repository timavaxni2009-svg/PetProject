    import { uMenu } from "../types/about.type";
    import Image from "next/image";
    
    export const AboutData: uMenu[] = [
        {
            img: <Image 
                    width={60} 
                    height={100} 
                    alt=""
                    className="h-auto object-cover" 
                    src={'/about1.svg'}/>, 
            label: "12 700+ довольных клиентов",
        },
        {
            img: <Image 
                    width={60} 
                    height={100} 
                    alt=""
                    className="h-auto object-cover" 
                    src={'/about2.svg'}/>, 
            label: "Опытные врачи - наша гордость",
        },
        {
            img: <Image 
                    width={60} 
                    height={100} 
                    alt=""
                    className="h-auto object-cover" 
                    src={'/about3.svg'}/>, 
            label: "Фиксированная цена за все лечение",

        },
        {
            img: <Image 
                    width={60} 
                    height={100} 
                    alt=""
                    className="h-auto object-cover" 
                    src={'/about4.svg'}/>, 
            label: "Специализация на передовых системах",

        },
        {
            img: <Image
                    width={60} 
                    height={100} 
                    alt=""
                    className="h-auto object-cover" 
                    src={'/about5.svg'}/>, 
            label: "Комплексная стамотологическая помощь",

        },
    ];