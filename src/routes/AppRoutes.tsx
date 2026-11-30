import { BrowserRouter, Route, Routes } from "react-router-dom";

import App from "../App";
import CustomersPage from "../features/customers/pages/CustomersPage";
import LoginPage from "../pages/auth/LoginPage";
import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<App />} />
                <Route path="/login" element={<LoginPage />} />
                <Route element={<ProtectedRoute />}>
                    <Route path="/dashboard" element={<CustomersPage />} />
                </Route>
                <Route path="*" element={<h1>404 Page not Found</h1>} />
            </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes;
