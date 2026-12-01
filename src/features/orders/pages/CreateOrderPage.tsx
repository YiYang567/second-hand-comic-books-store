import { useState } from "react";
import type { OrderItem } from "../types";
import "../../../styles/CommonStyles.css";

// Temporary customer data for testing
const customers = [
  { id: "customer-1", name: "Anna Example" },
  { id: "customer-2", name: "Mikko Example" },
];

// Temporary comic data for testing
const comics = [
  { id: 1, title: "Spider-Man", price: 8.5 },
  { id: 2, title: "Batman: Year One", price: 12 },
  { id: 3, title: "One Piece", price: 6.5 },
  { id: 4, title: "Dragon Ball", price: 5 },
];

export default function CreateOrderPage() {
  const [selectedCustomer, setSelectedCustomer] = useState("");
  const [selectedComicId, setSelectedComicId] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [items, setItems] = useState<OrderItem[]>([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const totalPrice = items.reduce(
    (total, item) => total + item.subtotal,
    0
  );

  function handleAddComic() {
    const selectedComic = comics.find(
      (comic) => comic.id === Number(selectedComicId)
    );

    if (!selectedComic || quantity < 1) {
      return;
    }
    

    const existingItem = items.find(
      (item) => item.comicId === String(selectedComic.id)
    );

    if (existingItem) {
      setItems(
        items.map((item) =>
          item.comicId === String(selectedComic.id)
            ? {
                ...item,
                quantity: item.quantity + quantity,
                subtotal:
                  (item.quantity + quantity) * item.unitPrice,
              }
            : item
        )
      );
    } else {
      const newItem: OrderItem = {
        comicId: String(selectedComic.id),
        title: selectedComic.title,
        quantity,
        unitPrice: selectedComic.price,
        subtotal: selectedComic.price * quantity,
      };

      setItems([...items, newItem]);
    }

    setSelectedComicId("");
    setQuantity(1);
    setErrorMessage("");
  }

  function handleRemoveComic(comicId: string) {
    setItems(items.filter((item) => item.comicId !== comicId));
  }

  function handleCreateOrder() {
  if (!selectedCustomer) {
    setErrorMessage("Please select a customer.");
    setSuccessMessage("");
    return;
  }

  if (items.length === 0) {
    setErrorMessage("Please add at least one comic book.");
    setSuccessMessage("");
    return;
  }

  setErrorMessage("");
  setSuccessMessage(
    "Order details are valid! Database saving will be added later."
  );
}

  return (
    <main className="orders-page">
      <h1 className="h1">Create New Order</h1>

      <p className="orders-description">
        Select a customer and add comic books to create a new order.
      </p>

        {errorMessage && (
        <p role="alert" className="error-message">
          {errorMessage}
        </p>
      )}

      {successMessage && (
        <p role="status" className="success-message">
          {successMessage}
        </p>
      )}

      {/* Customer Information */}
      <section className="create-order-section">
        <h2>Customer Information</h2>

        <div className="form-field">
          <label htmlFor="customer">Select Customer</label>

          <select
            id="customer"
            className="input"
            value={selectedCustomer}
            onChange={(event) => {
            setSelectedCustomer(event.target.value);
            setErrorMessage("");
            }}
            required
          >
            <option value="">Choose a customer</option>

            {customers.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {customer.name}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Comic Books */}
      <section className="create-order-section">
        <h2>Comic Books</h2>

        <div className="form-field">
          <label htmlFor="comic">Select Comic Book</label>

          <select
            id="comic"
            className="input"
            value={selectedComicId}
            onChange={(event) => {
            setSelectedComicId(event.target.value);
            setErrorMessage("");
            }}
            >
            <option value="">Choose a comic book</option>

            {comics.map((comic) => (
              <option key={comic.id} value={comic.id}>
                {comic.title} - {"\u20AC"}{comic.price.toFixed(2)}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="quantity">Quantity</label>

          <input
            id="quantity"
            className="input"
            type="number"
            min="1"
            value={quantity}
            onChange={(event) =>
              setQuantity(Math.max(1, Number(event.target.value)))
            }
          />
        </div>

        <button
        type="button"
        className="primary-button"
        onClick={handleAddComic}
        disabled={!selectedComicId}
        >
        Add Comic
        </button>
      </section>

      {/* Order Summary */}
      <section className="create-order-section">
        <h2>Order Summary</h2>

        {items.length === 0 ? (
          <p>No comic books added yet.</p>
        ) : (
          <table className="orders-table">
            <thead>
              <tr>
                <th>Comic Book</th>
                <th>Unit Price</th>
                <th>Quantity</th>
                <th>Subtotal</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {items.map((item) => (
                <tr key={item.comicId}>
                  <td>{item.title}</td>
                  <td>{"\u20AC"}{item.unitPrice.toFixed(2)}</td>
                  <td>{item.quantity}</td>
                  <td>{"\u20AC"}{item.subtotal.toFixed(2)}</td>
                  <td>
                    <button
                      type="button"
                      onClick={() => handleRemoveComic(item.comicId)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <h3>Total: {"\u20AC"}{totalPrice.toFixed(2)}</h3>

        <button
        type="button"
        className="primary-button"
        onClick={handleCreateOrder}
        >
        Create Order
        </button>
      </section>
    </main>
  );
}
