import type { Customer } from "../types";

type CustomerListProps = {
  customers: Customer[];
};

export default function CustomerList({ customers }: CustomerListProps) {
  if (customers.length === 0) {
    return <p>No customers found.</p>;
  }

  return (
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
  );
}
