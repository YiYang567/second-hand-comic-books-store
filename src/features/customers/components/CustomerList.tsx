import type { Customer } from "../types/types";

type CustomerListProps = {
  customers: Customer[];
};

export default function CustomerList({ customers }: CustomerListProps) {
  if (customers.length === 0) {
    return (
      <div className="customer-empty-state">
        <p>No customers found.</p>;
      </div>
    );
  }

  return (
    <div className="customer-table-container">
      <table>
        <caption>Customer list</caption>

        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Email</th>
            <th scope="col">Phone</th>
            <th scope="col">Membership</th>
          </tr>
        </thead>

        <tbody>
          {customers.map((customer) => (
            <tr key={customer.id}>
              <td>{customer.name}</td>
              <td>{customer.email}</td>
              <td>{customer.phone || "—"}</td>
              <td>{customer.isMember ? "Member" : "Regular"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
