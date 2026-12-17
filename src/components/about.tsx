import Image from "next/image";
import { AboutData } from "../shared/data/about.data";

export default function AboutSection() {
  return (
    <section id="about" className="items-center max-w-[1420px] m-auto flex px-8 lg:px-20 h-full justify-center lg:h-[650px]">
        <div className="grid lg:grid-cols-3 h-full lg:h-4/5 gap-10 lg:gap-20 grid-cols-1">
            <div className="grid gap-5">
                <span className="font-bold text-4xl lg:text-[40px]">5 причин</span>
                <p className=" text-3xl lg:text-[36px]">обратиться за красивой улыбкой в Huliana</p>
            </div>
            {AboutData.map((item) => (
                <div key={item.label} className="bg-gradient-to-b from-white to-gray-100 grid gap-5  text-sm lg:text-xl grid items-center w-full border border-gray-400 rounded-4xl p-5 font-medium">
                    {item.img}
                    {item.label}
                </div>
            ))} 
        </div>
    </section>
  );
}