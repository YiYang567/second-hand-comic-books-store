import { BrowserRouter, Route, Routes } from "react-router-dom";

import App from "../App";
import CustomersPage from "../features/customers/pages/CustomersPage";
import OrdersPage from "../features/orders/pages/OrdersPage";
import CreateOrderPage from "../features/orders/pages/CreateOrderPage";
import OrderDetailsPage from "../features/orders/pages/OrderDetailsPage";
import ComicBooksPage from "../features/comics/pages/ComicBooksPage";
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
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/orders/create" element={<CreateOrderPage />} />
          <Route path="/orders/:orderId" element={<OrderDetailsPage />} />
        </Route>

        <Route path="/comics" element={<ComicBooksPage />} />
        <Route path="/customers" element={<CustomersPage />} />

        <Route path="*" element={<h1>404 Page not Found</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
