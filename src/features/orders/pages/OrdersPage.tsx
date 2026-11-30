import OrderList from "../components/OrderList";
import { mockOrders } from "../data/mockOrders";
import "../../../styles/CommonStyles.css";

export default function OrdersPage() {
  return (
  <main className="orders-page">
    <h1 className="h1">Orders</h1>
    <p className="orders-description">
      Manage customer orders and track their status.
    </p>

    <OrderList orders={mockOrders} />
  </main>
);
}
