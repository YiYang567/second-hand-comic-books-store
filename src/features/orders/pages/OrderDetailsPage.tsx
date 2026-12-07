import { useNavigate, useParams } from "react-router-dom";
import { mockOrders } from "../data/mockOrders";
import Button from "../../../components/common/Button";
import "../../../styles/CommonStyles.css";

export default function OrderDetailsPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();

  const order = mockOrders.find((item) => item.id === orderId);

  if (!order) {
    return (
      <main className="orders-page">
        <h1 className="h1">Order Not Found</h1>
        <p>The requested order could not be found.</p>
        <Button onClick={() => navigate("/orders")}>
          Back to Orders
        </Button>
      </main>
    );
  }

  return (
    <main className="orders-page">
      <div className="orders-header">
        <div>
          <h1 className="h1">Order Details</h1>
          <p className="orders-description">
            Details for order {order.id}
          </p>
        </div>

        <Button onClick={() => navigate("/orders")}>
          Back to Orders
        </Button>
      </div>

      <section className="order-details-section">
        <div className="order-details-card">
          <h2>Order Information</h2>

          <p><strong>Order ID:</strong> {order.id}</p>
          <p><strong>Order Date:</strong> {order.orderDate}</p>
          <p><strong>Status:</strong> {order.status}</p>
        </div>

        <div className="order-details-card">
          <h2>Customer Information</h2>

          <p><strong>Customer ID:</strong> {order.customerId}</p>
          <p className="order-details-note">
            Additional customer information is not available in the
            current order data.
          </p>
        </div>
      </section>

      <section className="order-details-card">
        <h2>Ordered Comic Books</h2>

        <div className="orders-table-container">
          <table className="orders-table">
            <caption>Items in this order</caption>

            <thead>
              <tr>
                <th scope="col">Comic Book</th>
                <th scope="col">Quantity</th>
                <th scope="col">Unit Price</th>
                <th scope="col">Subtotal</th>
              </tr>
            </thead>

            <tbody>
              {order.items.map((item) => (
                <tr key={item.comicId}>
                  <td>{item.title}</td>
                  <td>{item.quantity}</td>
                  <td>€{item.unitPrice.toFixed(2)}</td>
                  <td>€{item.subtotal.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="order-details-total">
          <strong>Total Price:</strong>
          <strong>€{order.totalPrice.toFixed(2)}</strong>
        </div>
      </section>
    </main>
  );
}
