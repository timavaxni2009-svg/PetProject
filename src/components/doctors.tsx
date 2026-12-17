import Image from "next/image";
import { DoctorsData } from "../shared/data/doctors.data";

export default function DoctorsSection() {
  return (
    <section id="doctors" className="items-center py-16 lg:py-24 px-8 lg:px-20 h-full">
        <div className="gap-5 mb-20 grid">
            <span className="font-semibold justify-left flex text-4xl lg:text-[64px]">Врачи</span>
        </div>
        <div className="grid lg:grid-cols-3 gap-10 lg:gap-x-55 lg: gap-y-20 grid-cols-1">
            {DoctorsData.map((item) => (
                <div key={item.label} className="grid gap-9 text-sm lg:text-3xl items-center rounded-4xl p-5">
                    {item.img}
                    {item.label}
                </div>
            ))} 
        </div>
    </section>
  );
}