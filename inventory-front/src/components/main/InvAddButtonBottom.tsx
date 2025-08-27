import { useEffect } from "react";
import "styles/mainPage/InvAddButtonBottom.css";
import { useNavigate } from "react-router-dom";

export const InvAddButtonBottom = () => {
    const nav = useNavigate();
    const transAddPage = () => {
        nav("/item-add");
    };
    return(
        <div className="addButtonContainer" onClick={transAddPage}>
            <div className="addButtonText">+</div>
        </div>
    );
}