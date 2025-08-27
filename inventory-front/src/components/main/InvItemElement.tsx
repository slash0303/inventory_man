import "styles/mainPage/InvItemElement.css";

export interface InvItemElementProps{
    imgSrc?: string;
    itemAlias: string;
    itemName: string;
    leftCount: Number;
};

export const InvItemElement = (props: InvItemElementProps)=>{
    return(
        <div className="itemElementContainer">
            <div className="itemElementMainContentContainer">
                <div className="itemElementImageContainer">
                    <img src={props.imgSrc} alt="" className="itemElementImage" />
                </div>
                <div className="itemElementTextContainer">
                    <div className="itemElementItemAlias">{props.itemAlias}</div>
                    <div className="itemElementItemName">{props.itemName}</div>
                </div>
            </div>
            <div className="itemElementLeftCounter">{props.leftCount.toString()}개
                <div className="itemElementLeftCounterSmalltext"> 남음</div>
            </div>
        </div>
    );
}