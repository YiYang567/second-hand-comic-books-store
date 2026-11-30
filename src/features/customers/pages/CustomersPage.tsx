import CustomerList from "../components/CustomerList";
import type { Customer } from "../types/types";
import "../styles/customers.css";

const mockCustomers: Customer[] = [
  {
    id: "customer-1",
    name: "Anna Example",
    email: "anna@example.com",
    phone: "0401234567",
    isMember: true,
  },
  {
    id: "customer-2",
    name: "Mikko Example",
    email: "mikko@example.com",
    isMember: false,
  },
];

export default function CustomersPage() {
  return (
    <main className="customers-page">
      {/* Page Header */}
      <header className="customers-header">
        <div>
          <h1>Customers</h1>
          <p>Manage your customer database and membership information.</p>
        </div>
      </header>

      {/* customer summary */}
      <section className="customers-summary" aria-label="Custemer Summary">
        <div className="customer-stat-card">
          <span className="stat-label">Total </span>
          <span className="stat-value">{mockCustomers.length} </span>
          <span className="stat-description"> Custemers in the database</span>
        </div>
      </section>

      {/* customer list */}
      <section className="customers-list-section" aria-label="Customer list">
        <CustomerList customers={mockCustomers} />
      </section>
    </main>
  );
}
