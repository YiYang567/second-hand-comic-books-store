
import { useNavigate } from "react-router-dom";
import { useOrders } from "../../../context/OrderContext";
import type { Customer } from "../types/types";

type CustomerOrderHistoryProps = {
  customer: Customer;
};

export default function CustomerOrderHistory({
  customer,
}: CustomerOrderHistoryProps) {
  const { orders } = useOrders();
  const navigate = useNavigate();

  // Find orders belonging to the current customer
  const customerOrders = orders.filter(
    (order) => order.customerId === customer.id
  );

  return (
    <section
  className="customer-order-history customer-info-card"
  aria-label="Customer order history"
>
  <h2>Order History</h2>

  {customerOrders.length === 0 ? (
    <p className="customer-info-value">
      No order history found.
    </p>
  ) : (
    <div className="customer-orders-list">
      {customerOrders.map((order) => (
        <div className="customer-order-card" key={order.id}>
          <div className="customer-order-info">
            <div>
              <span className="customer-info-label">Order ID</span>
              <p className="customer-info-value">{order.id}</p>
            </div>

            <div>
              <span className="customer-info-label">Order Date</span>
              <p className="customer-info-value">{order.orderDate}</p>
            </div>

            <div>
              <span className="customer-info-label">Total Amount</span>
              <p className="customer-info-value">
                €{order.totalPrice.toFixed(2)}
              </p>
            </div>

            <div>
              <span className="customer-info-label">Status</span>
              <p className="customer-info-value">{order.status}</p>
            </div>
          </div>

          <button
            type="button"
            className="btn-view"
            onClick={() => navigate(`/orders/${order.id}`)}
          >
            View Order
          </button>
        </div>
      ))}
    </div>
  )}
</section>
    
  );
}
