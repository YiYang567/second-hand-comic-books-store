
import {
  BookOpen,
  Users,
  ShoppingCart,
  Banknote,
} from "lucide-react";

import StatCard from "../components/StatCard";
import RecentOrders from "../components/RecentOrders";
import QuickActions from "../components/QuickActions";
import InventoryChart from "../components/InventoryChart";
import { useDashboard } from "../hooks/useDashboard";
import type {
  QuickAction,
  StatCardData,
} from "../type";
import "../styles/dashboard.css";

const quickActions: QuickAction[] = [
  {
    title: "View Comics",
    description: "Manage your comic collection",
    icon: BookOpen,
    path: "/comics",
  },
  {
    title: "View Customers",
    description: "Manage registered customers",
    icon: Users,
    path: "/customers",
  },
  {
    title: "Create New Order",
    description: "Create a customer order",
    icon: ShoppingCart,
    path: "/orders/create",
  },
];


const Dashboard = () => {
  const { data: dashboardData, isLoading, isError, error } = useDashboard();

  if (isLoading) {
    return <p>Loading dashboard...</p>;
  }

  if (isError) {
    return (
      <p role="alert">
        Unable to load dashboard: {error.message}
      </p>
    );
  }

  if (!dashboardData) {
    return null;
  }

  const statistics: StatCardData[] = [
    {
      title: "Total Comics",
      value: dashboardData.statistics.totalComics,
      description: "Comics in catalogue",
      icon: BookOpen,
      iconBackground: "blue",
      iconColor: "blue",
    },
    {
      title: "Total Customers",
      value: dashboardData.statistics.totalCustomers,
      description: "Registered customers",
      icon: Users,
      iconBackground: "green",
      iconColor: "green",
    },
    {
      title: "Total Orders",
      value: dashboardData.statistics.totalOrders,
      description: "Orders received",
      icon: ShoppingCart,
      iconBackground: "orange",
      iconColor: "orange",
    },
    {
      title: "Inventory Value",
      value: new Intl.NumberFormat("en-FI", {
        style: "currency",
        currency: "EUR",
      }).format(dashboardData.statistics.inventoryValue),
      description: "Current stock value",
      icon: Banknote,
      iconBackground: "purple",
      iconColor: "purple",
    },
  ];

  return (
    <div className="dashboard">    

      <section className="dashboard-section">

        <div className="section-heading">
          <h2>Store Statistics</h2>
          <p>Overview of your store performance</p>
        </div>

        <div className="statistics-grid">

          {statistics.map((stat) => (
            <StatCard
              key={stat.title}
              title={stat.title}
              value={stat.value}
              description={stat.description}
              icon={stat.icon}
              iconBackground={stat.iconBackground}
              iconColor={stat.iconColor}
            />
          ))}

        </div>
      </section>
      

      <InventoryChart data={dashboardData.inventory} />
      

      <RecentOrders orders={dashboardData.recentOrders} />
      

      <QuickActions actions={quickActions} />

    </div>
  );
};

export default Dashboard;
