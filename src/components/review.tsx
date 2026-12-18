// src/components/review.tsx
import { ReviewData } from "../shared/data/reviev.data";

export default function ReviewSection() {
  return (
    <section id="reviev" className="items-center max-w-[1420px] m-auto px-8 lg:px-20 py-24  h-full justify-center">
      <h2 className="text-4xl gap-5 mb-10 flex lg:text-[64px] font-bold mb-8">
        Отзывы о врачах
      </h2>

      <div
        className="
          flex gap-4 overflow-x-auto pb-4 px-4
          lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:pb-0 lg:mx-auto lg:px-0
        "
      >
        {ReviewData.map((item) => (
          <div
            key={item.label}
            className="
              snap-start shrink-0 w-[320px] max-w-[85vw]
              lg:w-auto lg:max-w-none lg:shrink
              bg-gradient-to-br from-[#EAF4FF] to-[#F7FBFF]
              rounded-2xl border border-gray-400
              p-5 flex flex-col gap-3
            "
          >

            <div>
              <p className="text-xs text-gray-500">Врач</p>
              <p className="font-medium text-gray-900">{item.doctor}</p>
            </div>

            <div>
              <p className="text-xs text-gray-500">Пациент</p>
              <p className="font-medium text-gray-900">{item.patient}</p>
            </div>

            <p className="text-sm font-medium text-gray-900">{item.date}</p>

            <p className="text-sm text-gray-700 leading-relaxed mt-1">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}