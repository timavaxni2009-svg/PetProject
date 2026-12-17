    import { APP_ROUTES } from "../routes/app.route";
    import { sMenu } from "../types/services.data";
    import Image from "next/image";
    
    export const DoctorsData: sMenu[] = [
        {
            img: <Image 
                    width={250} 
                    height={100} 
                    className="h-auto object-cover" 
                    src={'/doctor1.png'}/>, 
            label: "Кульфаев Расул Разакович.",
        },
        {
            img: <Image 
                    width={250} 
                    height={100} 
                    className="h-auto object-cover" 
                    src={'/doctor2.png'}/>,
            label: "Кульфаев Расул Разакович.",
        },
        {
            img: <Image 
                    width={250} 
                    height={100} 
                    className="h-auto object-cover" 
                    src={'/doctor3.png'}/>, 
            label: "Кульфаев Расул Разакович.",

        },
        {
            img: <Image 
                    width={250} 
                    height={100} 
                    className="h-auto object-cover" 
                    src={'/doctor4.png'}/>,
            label: "Кульфаев Расул Разакович.",

        },
        {
            img: <Image
                    width={250} 
                    height={100} 
                    className="h-auto object-cover" 
                    src={'/doctor5.png'}/>, 
            label: "Кульфаев Расул Разакович.",

        },
        {
            img: <Image
                    width={250} 
                    height={100} 
                    className="h-auto object-cover" 
                    src={'/doctor6.png'}/>, 
            label: "Кульфаев Расул Разакович.",

        },
    ];