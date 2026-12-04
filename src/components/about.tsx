import Image from "next/image";

export default function AboutSection() {
  return (
    <section id="about" className="flex items-center min-w-15/20 justify-around h-[650px]">
        <div className="">
            <div className="flex gap-3">
                <h1 className="text-[64px]">Врачи</h1>
                <h1 className="text-[64px] font-bold">Huliana</h1>
            </div>
            <p className="text-[25px]">Наши специалисты справляются с самыми сложными<br/>патологиями прикуса и готовы предоставить<br/>комплексное стоматологическое лечение</p>
        </div>
        <div className="">
            <Image width="623" height="434" className="h-434px" src={'/main.png'} />
        </div>
    </section>
  );
}