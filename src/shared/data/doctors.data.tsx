    import { uMenu } from "../types/about.type";
    import Image from "next/image";
    
    export const DoctorsData: uMenu[] = [
        {
            img: <Image 
                    width={250} 
                    height={100}
                    alt=""
                    className="h-auto object-cover" 
                    src={'/doctor1.png'}/>, 
            label: "Кульфаев Расул Разакович.",
        },
        {
            img: <Image 
                    width={250} 
                    height={100} 
                    alt=""
                    className="h-auto object-cover" 
                    src={'/doctor2.png'}/>,
            label: "Кульфаев Расул Разакович.",
        },
        {
            img: <Image 
                    width={250} 
                    height={100} 
                    alt=""
                    className="h-auto object-cover" 
                    src={'/doctor3.png'}/>, 
            label: "Кульфаев Расул Разакович.",

        },
        {
            img: <Image 
                    width={250} 
                    height={100} 
                    alt=""
                    className="h-auto object-cover" 
                    src={'/doctor4.png'}/>,
            label: "Кульфаев Расул Разакович.",

        },
        {
            img: <Image
                    width={250} 
                    height={100} 
                    alt=""
                    className="h-auto object-cover" 
                    src={'/doctor5.png'}/>, 
            label: "Кульфаев Расул Разакович.",

        },
        {
            img: <Image
                    width={250} 
                    alt=""
                    height={100} 
                    className="h-auto object-cover" 
                    src={'/doctor6.png'}/>, 
            label: "Кульфаев Расул Разакович.",

        },
    ];