import { ButtonHTMLAttributes, PropsWithChildren, RefObject, useEffect, useRef } from "react";

import "styles/common/button/TextButton.css";

interface TextButtonProps extends PropsWithChildren{
    type?: "submit" | "reset" | "button";
    colorType: "primary" | "secondary" | string;
    available: "enabled" | "disabled";
}

const TextButton = (props: TextButtonProps) => {
    const buttonRef: RefObject<HTMLButtonElement | null> = useRef<HTMLButtonElement>(null);

    useEffect(()=>{
        if(buttonRef.current){
            if(props.available) buttonRef.current.disabled = true;
            else buttonRef.current.disabled = false;
        }
    }, [props.available]);

    return(
        <button ref={buttonRef}></button>
    )
}