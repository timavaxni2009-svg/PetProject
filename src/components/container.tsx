import React from "react";

interface ContainerProps{
    className?: string;
    children?: React.ReactNode;
}

export function Container({ className="" , children } : ContainerProps){
    return(
        <div className={"" + className}>
            {children}
        </div>
    );
}