import { useNavigate } from "react-router-dom";
import Button from "../../../components/common/Button";
import OrderList from "../components/OrderList";
import { useOrders } from "../../../context/OrderContext";
import "../../../styles/CommonStyles.css";

export default function OrdersPage() {
  const navigate = useNavigate();
  const { orders } = useOrders();

  return (
    <main className="orders-page">
      <div className="orders-header">
        <div>
          <h1 className="h1">Orders</h1>
          <p className="orders-description">
            Manage customer orders and track their status.
          </p>
        </div>

        <Button onClick={() => navigate("/orders/create")}>
          + Create Order
        </Button>
      </div>

      <OrderList orders={orders} />
    </main>
  );
}
