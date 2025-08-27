import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainPage from "pages/MainPage.tsx";
import AddPage from "pages/AddPage.tsx";

const PageRoutes = () => {
    return(
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<MainPage></MainPage>}></Route>
                <Route path="/item-add" element={<AddPage></AddPage>}></Route>
            </Routes>
        </BrowserRouter>
    );
};

export default PageRoutes;