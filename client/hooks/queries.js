import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/queryKeys";
import {
  getBill,
  getCategories,
  getMenuItems,
  getOrders,
  getSeatingAreas,
  getTables,
} from "@/services";

// Every read in the app. Components that use the same hook share one cache.

export const useSeatingAreas = () =>
  useQuery({ queryKey: QUERY_KEYS.SEATING_AREAS, queryFn: getSeatingAreas });

export const useTables = () =>
  useQuery({ queryKey: QUERY_KEYS.TABLES, queryFn: getTables });

export const useCategories = () =>
  useQuery({ queryKey: QUERY_KEYS.CATEGORIES, queryFn: getCategories });

export const useMenuItems = () =>
  useQuery({ queryKey: QUERY_KEYS.MENU_ITEMS, queryFn: getMenuItems });

// `options` are extra useQuery settings, such as { refetchInterval }.
export const useOrders = (options) =>
  useQuery({ queryKey: QUERY_KEYS.ORDERS, queryFn: getOrders, ...options });

export const useBill = (orderId) =>
  useQuery({
    queryKey: QUERY_KEYS.BILL(orderId),
    queryFn: () => getBill(orderId),
  });
