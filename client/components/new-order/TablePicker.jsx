"use client";

import { useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { Armchair, ChevronDown } from "lucide-react";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import StatusMessage from "@/components/StatusMessage";
import TableFloor from "@/components/orders/TableFloor";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { ROUTES } from "@/constants/routes";
import { getOrders, getTables } from "@/services";
import { useCartStore } from "@/store/useCartStore";
import { ORDER_STATUS } from "@/constants/orderStatus";

// Button with the chosen table; opens the floor so free tables are obvious.
export default function TablePicker({ className }) {
  const [open, setOpen] = useState(false);
  const { tableId, setTableId } = useCartStore();
  const tables = useQuery({ queryKey: QUERY_KEYS.TABLES, queryFn: getTables });
  const orders = useQuery({ queryKey: QUERY_KEYS.ORDERS, queryFn: getOrders });

  const selected = tables.data?.find((table) => table.id === tableId);
  const pick = (table) => {
    setTableId(table.id);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          type="button"
          size="lg"
          variant={selected ? "outline" : "secondary"}
          className={className}
        >
          <Armchair aria-hidden="true" />
          {selected
            ? `${selected.name} · ${selected.seating_area_name}`
            : "Choose a table"}
          <ChevronDown className="ml-auto" aria-hidden="true" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[85dvh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Choose a table</DialogTitle>
          <DialogDescription>
            An occupied table gets a second bill.
          </DialogDescription>
        </DialogHeader>
        {tables.isLoading || orders.isLoading ? (
          <LoadingSkeleton
            count={6}
            className="grid-cols-2 sm:grid-cols-4"
            itemClassName="h-24"
          />
        ) : null}
        {tables.error || orders.error ? (
          <StatusMessage
            title="Couldn't load tables"
            onRetry={() => {
              tables.refetch();
              orders.refetch();
            }}
          />
        ) : null}
        {tables.data?.length === 0 ? (
          <StatusMessage
            icon={Armchair}
            title="No tables yet"
            action={
              <Button asChild size="lg">
                <Link href={ROUTES.TABLES}>Add tables</Link>
              </Button>
            }
          />
        ) : null}
        {tables.data && orders.data ? (
          <TableFloor
            tables={tables.data}
            activeOrders={orders.data.filter(
              (order) => order.status === ORDER_STATUS.ACTIVE,
            )}
            now={orders.dataUpdatedAt}
            getTileProps={(table) => ({
              selected: table.id === tableId,
              onClick: () => pick(table),
            })}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
