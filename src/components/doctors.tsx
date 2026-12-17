import Image from "next/image";
import { DoctorsData } from "../shared/data/doctors.data";

export default function DoctorsSection() {
  return (
    <section id="doctors" className="justify-center max-w-[1420px] lg:m-auto grid py-16 lg:py-24 px-8 lg:px-20 h-full">
        <div className="mb-20">
            <span className="font-semibold text-4xl lg:text-[64px]">Врачи</span>
        </div>
        <div className="grid lg:grid-cols-3 gap-10 lg:gap-x-55 lg:gap-y-20 grid-cols-2">
            {DoctorsData.map((item) => (
                <div key={item.label} className="grid gap-9 text-xl lg:text-3xl rounded-4xl p-5">
                    {item.img}
                    {item.label}
                </div>
            ))} 
        </div>
    </section>
  );
}