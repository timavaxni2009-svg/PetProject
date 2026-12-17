import { ReviewData } from "../shared/data/reviev.data";

export default function ReviewSection() {
  return (
    <section id="services" className="items-center max-w-[1420px] m-auto flex px-8 lg:px-20 lg:py-24 py-16 h-full justify-center h-full">
        <div>
            <div className="gap-5 mb-20 grid">
                <span className="font-semibold justify-left flex text-4xl lg:text-[64px]">Отзывы о врачах</span>
            </div>
            <div className="grid lg:grid-cols-3 h-full lg:h-4/5 gap-10 lg:gap-20 grid-cols-2">
                {ReviewData.map((item) => (
                    <div key={item.label} className="bg-gradient-to-b from-white to-blue-100 grid gap-5 text-sm lg:text-xl grid border border-gray-400 rounded-4xl p-5 font-medium">
                        {item.doctor}
                        {item.patient}
                        {item.date}
                        {item.label}
                    </div>
                ))} 
            </div>
        </div>
    </section>
  );
}