import CustomerList from "../components/CustomerList";
import type { Customer } from "../types";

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
    <main>
      <h1>Customers</h1>
      <p>Total customers: {mockCustomers.length}</p>

      <CustomerList customers={mockCustomers} />
    </main>
  );
}
