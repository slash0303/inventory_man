import { InvAddButtonBottom } from "components/main/InvAddButtonBottom";
import { InvItemElement } from "components/main/InvItemElement";

const MainPage = () => {
    return(
        <div id="MainPage" className="mainPage">
            <div className="itemWarningContainer">
                <div className="itemWarningTitle"></div>
            </div>
            <div className="itemListContainer">
                <InvItemElement itemAlias="hello" itemName="fuckyou" leftCount={1}></InvItemElement>
            </div>
                <InvAddButtonBottom></InvAddButtonBottom>
        </div>
    );
};

export default MainPage;