import Image from "next/image";
import { ServicesData } from "../shared/data/services.data";

export default function ServicesSection() {
  return (
    <section id="services" className="items-center max-w-[1420px] m-auto flex px-8 lg:px-20 lg:py-24 py-16 h-full justify-center h-full">
        <div>
        <div className="gap-5 mb-20 grid">
            <span className="font-semibold justify-center flex text-4xl lg:text-[64px]">Комплексная стоматология</span>
            <p className="text-2xl justify-center flex lg:text-[32px]">Лечитесь в одном месте</p>
        </div>
        <div className="grid lg:grid-cols-3 h-full lg:h-4/5 gap-10 lg:gap-20 grid-cols-1">
            {ServicesData.map((item) => (
                <div key={item.label} className="bg-gradient-to-b from-white to-gray-100 grid gap-5  text-sm lg:text-xl grid items-center w-full border border-gray-400 rounded-4xl p-5 font-medium">
                    {item.img}
                    {item.label}
                </div>
            ))} 
        </div>
        </div>
    </section>
  );
}