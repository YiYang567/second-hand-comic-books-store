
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
      className="customer-order-history"
      aria-label="Customer order history"
    >
      <h2>Order History</h2>

      {customerOrders.length === 0 ? (
        <p>No order history found.</p>
      ) : (
        <div className="orders-table-container">
          <table className="orders-table">
            <caption>Orders placed by {customer.name}</caption>

            <thead>
              <tr>
                <th scope="col">Order ID</th>
                <th scope="col">Order Date</th>
                <th scope="col">Total Amount</th>
                <th scope="col">Status</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>

            <tbody>
              {customerOrders.map((order) => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.orderDate}</td>
                  <td>€{order.totalPrice.toFixed(2)}</td>
                  <td>{order.status}</td>
                  <td>
                    <button
                      type="button"
                      onClick={() => navigate(`/orders/${order.id}`)}
                    >
                      View Order
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
