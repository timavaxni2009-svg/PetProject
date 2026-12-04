import Image from "next/image";

export default function MainSection() {
  return (
    <section 
      id="about" 
      className="relative overflow-hidden flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-20 py-16 lg:py-24 w-full max-w-[1440px] mx-auto px-4 lg:px-10"
    >
      <div className="relative z-10 flex flex-col items-center lg:items-start text-center lg:text-left">
        <div className="flex gap-3 flex-wrap justify-center lg:justify-start">
          <h1 className="text-4xl md:text-[64px] leading-tight">
            Врачи <span className="font-bold">Huliana</span>
          </h1>
        </div>
        <p className="text-lg md:text-[25px] mt-4 max-w-[600px] text-gray-700">
          Наши специалисты справляются с самыми сложными патологиями прикуса и готовы предоставить комплексное стоматологическое лечение
        </p>
      </div>

      {/* Блок с фото */}
      <div className="lg:w-2/4">
        <Image 
          width={1000} 
            height={700} 
          className="w-full  lg:max-w-[800px] xl:max-w-[900px] h-auto object-cover" 
          src={'/main.png'} 
          alt="Команда врачей клиники Huliana" 
        />
      </div>
    </section>
  );
}