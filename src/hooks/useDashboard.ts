import { useQuery } from "@tanstack/react-query";
import { getDashboardStats } from "@/services/api/dashboard";
import type { DashboardStats } from "@/types/dashboard.type";

export const keys = {
  all: ["dashboard"] as const,
  stats: () => [...keys.all, "stats"] as const,
};

const defaultStats: DashboardStats = {
  customers: 0,
  products: 0,
  product_categories: 0,
  inquiries: 0,
  orders: 0,
  inquiries_by_status: { pending: 0, in_progress: 0, resolved: 0, closed: 0 },
  orders_by_status: {
    pending: 0,
    processing: 0,
    out_for_delivery: 0,
    delivered: 0,
    complete: 0,
    cancel: 0,
  },
};

function normalizeDashboardStats(payload: unknown): DashboardStats {
  const stats = (payload as { data?: DashboardStats })?.data ?? payload;

  if (!stats || typeof stats !== "object") {
    return defaultStats;
  }

  return {
    ...defaultStats,
    ...stats,
    inquiries_by_status: {
      ...defaultStats.inquiries_by_status,
      ...(stats as DashboardStats).inquiries_by_status,
    },
    orders_by_status: {
      ...defaultStats.orders_by_status,
      ...(stats as DashboardStats).orders_by_status,
    },
  };
}

export function useDashboardStats() {
  return useQuery<DashboardStats>({
    queryKey: keys.stats(),
    queryFn: async (): Promise<DashboardStats> => {
      const response = await getDashboardStats();
      return normalizeDashboardStats(response);
    },
  });
}
