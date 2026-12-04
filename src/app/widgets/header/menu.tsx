import { MenuData } from "@/src/shared/data/menu.data";
import Link from "next/link";
export const Menu = () => {
    return(
        <menu className="flex p-5">
            {MenuData.map((item, key) => (
                <ul className="">
                    <li className="">
                        <Link href={item.uri} className="text-lg p-6 font-medium">{item.label}</Link>
                    </li>
                </ul>
            ))}
        </menu>
    );
}