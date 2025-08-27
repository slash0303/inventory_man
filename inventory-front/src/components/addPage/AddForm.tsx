import InputSet from "components/common/form/InputSet";
import { useRef } from "react";
import "styles/addPage/AddForm.css";

const AddForm = () => {
    const formRef = useRef<HTMLFormElement>(null);

    return(
        <form action="post" className="addForm" id="addForm" ref={formRef}>
            <fieldset>
                <InputSet inputId="itemAlias">Item alias</InputSet>
                <InputSet inputId="itemName">Item name</InputSet>
                <InputSet inputId="itemPrice">Price</InputSet>
                <button type="submit" className="">Submit</button>
            </fieldset>
        </form>
    );
};

export default AddForm;