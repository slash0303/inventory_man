import { PropsWithChildren } from "react";
import "styles/common/InputSet.css";

interface InputSetProps extends PropsWithChildren{
    inputId: string;
    placeHolder?: string;
}

const InputSet = (props: InputSetProps)=>{
    return(
        <div className="inputSet">
            <label htmlFor={props.inputId}>{props.children}</label>
            <input type="text" id={props.inputId} placeholder={props.placeHolder}/>
        </div>
    );
}

export default InputSet;
export type { InputSetProps };