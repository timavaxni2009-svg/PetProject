import { Container } from "@/src/components/container";
import React from "react";
import Image from "next/image";

interface HeaderProps {
    className?: string;
    children: React.ReactNode
}

export function Header({children }: HeaderProps) {
  return (
    <header className={`border-b border-gray-200`}>
      <Container>
        <div className="flex h-20 items-center justify-around">
            <Image src="/Group_73.svg" alt="Huliana" width={150} height={40} priority />
          {children}
        </div>
      </Container>
    </header>
  );
}