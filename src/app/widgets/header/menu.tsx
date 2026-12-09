import { MenuData } from "@/src/shared/data/menu.data";

export const Menu = () => {
    return(
       <nav aria-label="Основная навигация" className="hidden lg:flex items-center">
            <ul className="flex items-center gap-6 xl:gap-6">
                {MenuData.map((item) => (
                   <li key={item.label} className="whitespace-nowrap cursor-pointer text-xl p-3 font-medium">
                        {item.label}
                    </li>
                ))} 
            </ul>
        </nav>
    );
}