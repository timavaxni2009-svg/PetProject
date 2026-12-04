import { Container } from "@/src/components/container";
import React from "react";
import Image from "next/image";

interface HeaderProps {
    className?: string;
    children: React.ReactNode
}

export function Header({className, children}: HeaderProps){
    return(
        <header className={"border-b items-center justify-around flex w-full" + className}>
            <Image width="190" height="40" className="h-13" src={'/Group_73.svg'} />
            <Container className="">
                {children}
            </Container>
        </header>
    );
}