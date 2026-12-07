import type { Customer } from "../types/types";

type CustomerListProps = {
  customers: Customer[];
  onViewDetails: (customer: Customer) => void;
};

export default function CustomerList({
  customers,
  onViewDetails,
}: CustomerListProps) {
  if (customers.length === 0) {
    return <p>No customers found.</p>;
  }

  return (
    //<div className="customer-table-container">//
    <table>
      <caption>Customer list</caption>

      <thead>
        <tr>
          <th scope="col">Name</th>
          <th scope="col">Email</th>
          <th scope="col">Phone</th>
          <th scope="col">Membership</th>
          <th scope="col">Actions</th>
        </tr>
      </thead>

      <tbody>
        {customers.map((customer) => (
          <tr key={customer.id}>
            <td>{customer.name}</td>
            <td>{customer.email}</td>
            <td>{customer.phone || "—"}</td>
            <td>{customer.isMember ? "Member" : "Regular"}</td>
            <td>
              <button type="button" onClick={() => onViewDetails(customer)}>
                View Details
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
