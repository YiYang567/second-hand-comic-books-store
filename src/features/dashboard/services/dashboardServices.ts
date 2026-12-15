import { supabase } from "../../../lib/supabaseClient";
import type {
  DashboardData,
  DashboardStatistics,
  InventoryCategory,
  OrderStatus,
  RecentOrder,
} from "../type";
import { dashboardDataSchema } from "../type";

async function getStatistics(): Promise<DashboardStatistics> {
  const [
    { count: totalComics, error: comicsError },
    { count: totalCustomers, error: customersError },
    { count: totalOrders, error: ordersError },
    { data: comics, error: inventoryError },
  ] = await Promise.all([
    supabase.from("comics").select("*", { count: "exact", head: true }),
    supabase.from("customers").select("*", { count: "exact", head: true }),
    supabase.from("orders").select("*", { count: "exact", head: true }),
    supabase.from("comics").select("*"),
  ]);

  if (comicsError) throw comicsError;
  if (customersError) throw customersError;
  if (ordersError) throw ordersError;
  if (inventoryError) throw inventoryError;

  const inventoryValue = (comics ?? []).reduce((total, comic) => {
    const stock = Number(
      comic.stock_quantity ?? comic.stock ?? comic.quantity ?? 0,
    );

    return (
      total +
      Number(comic.price ?? 0) * stock
    );
  }, 0);

  return {
    totalComics: totalComics ?? 0,
    totalCustomers: totalCustomers ?? 0,
    totalOrders: totalOrders ?? 0,
    inventoryValue,
  };
}

function normalizeStatus(status: unknown): OrderStatus {
  if (
    status === "Completed" ||
    status === "Pending" ||
    status === "Processing" ||
    status === "Cancelled"
  ) {
    return status;
  }

  return "Pending";
}

async function getRecentOrders(): Promise<RecentOrder[]> {
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .limit(5);

  if (error) throw error;

  return ((data ?? []) as Record<string, unknown>[]).map((order) => {
    const customerRelation = order.customers;
    const customer =
      Array.isArray(customerRelation)
        ? customerRelation[0] as { name?: unknown } | undefined
        : customerRelation as { name?: unknown } | null;

    const dateValue =
      order.order_date ??
      order.orderDate ??
      order.created_at ??
      order.date;

    const totalValue =
      order.total ??
      order.total_price ??
      order.totalPrice ??
      0;

    const parsedDate =
      typeof dateValue === "string" ? new Date(dateValue) : null;
    const formattedDate =
      parsedDate && !Number.isNaN(parsedDate.getTime())
        ? new Intl.DateTimeFormat("en-FI", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }).format(parsedDate)
        : "Unknown date";

    return {
      id: String(order.id),
      customer:
        typeof customer?.name === "string"
          ? customer.name
          : typeof order.customer_name === "string"
            ? order.customer_name
            : "Unknown customer",
      date: formattedDate,
      total: Number(totalValue),
      status: normalizeStatus(order.status),
    };
  });
}

async function getInventory(): Promise<InventoryCategory[]> {
  const { data, error } = await supabase
    .from("comics")
    .select("*");

  if (error) throw error;

  const categoryTotals: Record<string, number> = {};

  for (const comic of data ?? []) {
    const category =
      typeof comic.category === "string" && comic.category.trim()
        ? comic.category
        : typeof comic.category_name === "string" && comic.category_name.trim()
          ? comic.category_name
          : typeof comic.genre === "string" && comic.genre.trim()
            ? comic.genre
            : "Uncategorized";
    const stock = Number(
      comic.stock_quantity ?? comic.stock ?? comic.quantity ?? 0,
    );

    categoryTotals[category] =
      (categoryTotals[category] ?? 0) +
      stock;
  }

  return Object.entries(categoryTotals).map(([category, comics]) => ({
    category,
    comics,
  }));
}

async function getDashboardData(): Promise<DashboardData> {
  const [statistics, inventory, recentOrders] = await Promise.all([
    getStatistics(),
    getInventory(),
    getRecentOrders(),
  ]);

  return dashboardDataSchema.parse({
    statistics,
    inventory,
    recentOrders,
  });
}

export const dashboardService = {
  getStatistics,
  getInventory,
  getRecentOrders,
  getDashboardData,
};
