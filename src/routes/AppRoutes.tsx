
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import App from "../App";
import LoginPage from "../pages/auth/LoginPage";
import ComicBooksPage from "../features/comics/pages/ComicBooksPage";

function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<App />} />
                <Route path="/comics" element={<ComicBooksPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes;
