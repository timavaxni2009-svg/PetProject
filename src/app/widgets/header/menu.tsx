import { MenuData } from "@/src/shared/data/menu.data";
import Link from "next/link";
export const Menu = () => {
    return(
       <nav aria-label="Основная навигация" className="hidden lg:flex items-center">
            <ul className="flex items-center gap-6 xl:gap-6">
                {MenuData.map((item) => (
                <Link key={item.label} href={item.uri} className="whitespace-nowrap cursor-pointer text-xl p-3 font-medium">
                    {item.label}
                </Link>
            ))}
            </ul>
        </nav>
    );
}