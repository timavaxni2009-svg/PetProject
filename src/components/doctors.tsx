import Image from "next/image";
import { DoctorsData } from "../shared/data/doctors.data";

export default function DoctorsSection() {
  return (
    <section id="doctors" className="items-center max-w-[1420px] m-auto py-16 grid px-8 lg:px-20 py-24  h-full justify-center">
        <div className="gap-5 mb-10 grid">
            <span className="font-semibold justify-left flex text-4xl lg:text-[64px]">Врачи</span>
        </div>
        <div className="grid lg:grid-cols-3 lg:gap-x-55 lg:gap-y-20 grid-cols-2">
            {DoctorsData.map((item) => (
                <div key={item.label} className="grid gap-7 text-sm lg:text-3xl items-center rounded-4xl p-3">
                    {item.img}
                    {item.label}
                </div>
            ))} 
        </div>
    </section>
  );
}