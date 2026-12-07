import { useState, type FormEvent } from "react";
import CustomerList from "../components/CustomerList";
import CustomerDetails from "../components/CustomerDetails";
import type { Customer } from "../types/types";
import "../styles/customers.css";
import AddCustomerForm from "../components/AddCustomerForm";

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

// Membership filter options
type MembershipFilter = "all" | "member" | "regular";

export default function CustomersPage() {
  // Current text in the search input
  const [searchInput, setSearchInput] = useState("");

  // Search keyword confirmed by clicking Search
  const [appliedSearchTerm, setAppliedSearchTerm] = useState("");
  // Membership filter
  const [membershipFilter, setMembershipFilter] =
    useState<MembershipFilter>("all");

  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(
    null,
  );
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);

  const [showAddForm, setShowAddForm] = useState(false);

  // Apply search when the form is submitted
  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAppliedSearchTerm(searchInput.trim());
  };
  const handleViewDetails = (customer: Customer) => {
    setSelectedCustomer(customer);
  };

  const handleBackToList = () => {
    setSelectedCustomer(null);
  };

  const handleAddCustomer = (newCustomer: Customer) => {
    setCustomers((previousCustomers) => [newCustomer, ...previousCustomers]);

    setShowAddForm(false);
  };

  // Filter customers by search term and membership status
  const filteredCustomers = customers.filter((customer) => {
    const normalizedSearchTerm = appliedSearchTerm.trim().toLowerCase();

    const matchesSearch =
      customer.name.toLowerCase().includes(normalizedSearchTerm) ||
      customer.email.toLowerCase().includes(normalizedSearchTerm);

    const matchesMembership =
      membershipFilter === "all" ||
      (membershipFilter === "member" && customer.isMember) ||
      (membershipFilter === "regular" && !customer.isMember);

    return matchesSearch && matchesMembership;
  });

  return (
    <main className="customers-page">
      {/* Page Header */}
      <header className="customers-header">
        <div>
          <h1>Customers</h1>
          <p>Manage your customer database and membership information.</p>
        </div>
        <button type="button" onClick={() => setShowAddForm(true)}>
          + Add Customer
        </button>
      </header>

      {/* customer summary */}
      <section className="customers-summary" aria-label="Custemer Summary">
        <div className="customer-stat-card">
          <span className="stat-label">Total </span>
          <span className="stat-value">{customers.length} </span>
          <span className="stat-description"> Custemers in the database</span>
        </div>
      </section>
      {/* Search and Membership Filter */}
      <section
        className="customers-controls"
        aria-label="Customer search and filters"
      >
        <form className="customers-search" onSubmit={handleSearch}>
          <label htmlFor="customer-search">Search Customers</label>
          <div className="customers-search-row">
            <input
              id="customer-search"
              type="search"
              placeholder="Search by name or email..."
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
            />
            <button type="submit">Search</button>
          </div>
        </form>

        <div className="customers-filter">
          <label htmlFor="membership-filter">Membership</label>

          <select
            id="membership-filter"
            value={membershipFilter}
            onChange={(event) =>
              setMembershipFilter(event.target.value as MembershipFilter)
            }
          >
            <option value="all">All Customers</option>
            <option value="member">Members</option>
            <option value="regular">Regular Customers</option>
          </select>
        </div>
      </section>

      {/* customer list */}
      <section className="customers-list-section" aria-label="Customer list">
        <p className="customers-results-count">
          Showing {filteredCustomers.length} of {customers.length} customers
        </p>
        {selectedCustomer ? (
          <CustomerDetails
            customer={selectedCustomer}
            onBack={handleBackToList}
          />
        ) : showAddForm ? (
          <AddCustomerForm
            onAddCustomer={handleAddCustomer}
            onCancel={() => setShowAddForm(false)}
          />
        ) : (
          <CustomerList
            customers={filteredCustomers}
            onViewDetails={handleViewDetails}
          />
        )}
      </section>
    </main>
  );
}
