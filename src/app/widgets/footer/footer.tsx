import Link from "next/link";
import { FOOTER_COLUMNS } from "@/src/shared/data/footer.data";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="items-center max-w-[1420px] m-auto flex px-8 lg:px-20 py-24 h-full justify-center">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-30">
        
        <ul className="space-y-3 text-lg">
          {FOOTER_COLUMNS[0].map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="text-[20px]">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <ul className="space-y-3 text-lg">
          {FOOTER_COLUMNS[1].map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="text-[20px]">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="col-span-2">

          <Image src="/Group_73.svg" alt="Huliana" width={150} height={40} priority />

          <hr className="my-6 border-gray-300" />

          <p className="text-lg font-bold mb-3">Оплата картами</p>
          <div className="flex items-center gap-5 text-gray-400 font-bold text-lg">
            <Image src="/mir.svg" alt="Huliana" width={60} height={40} priority />
            <Image src="/visa.svg" alt="Huliana" width={60} height={40} priority />
            <Image src="/mscard.svg" alt="Huliana" width={60} height={40} priority />
          </div>
        </div>

      </div>
    </footer>
  );
}