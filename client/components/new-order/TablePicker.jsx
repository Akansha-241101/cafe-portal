"use client";

import { useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { Armchair, ChevronDown } from "lucide-react";
import TablePickerFloor from "@/components/new-order/TablePickerFloor";
import ErrorMessage from "@/components/shared/ErrorMessage";
import LoadingMessage from "@/components/shared/LoadingMessage";
import StatusMessage from "@/components/shared/StatusMessage";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ORDER_STATUS } from "@/constants/orderStatus";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { ROUTES } from "@/constants/routes";
import { getOrders, getTables } from "@/services";
import { useCartStore } from "@/store/useCartStore";

export default function TablePicker({ className }) {
  const [open, setOpen] = useState(false);

  // Get the chosen table from the cart
  const { tableId, setTableId } = useCartStore();

  // Get the tables using tables api
  const tables = useQuery({ queryKey: QUERY_KEYS.TABLES, queryFn: getTables });

  // Get the orders using orders api
  const orders = useQuery({ queryKey: QUERY_KEYS.ORDERS, queryFn: getOrders });

  // Find the chosen table, to show its name on the button
  const selectedTable = tables.data?.find((table) => table.id === tableId);

  // Choose a table and close the dialog
  const pickTable = (table) => {
    setTableId(table.id);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          type="button"
          size="lg"
          variant={selectedTable ? "outline" : "secondary"}
          className={className}
        >
          <Armchair aria-hidden="true" />
          {selectedTable
            ? `${selectedTable.name} · ${selectedTable.seating_area_name}`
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
        {(tables.isPending || orders.isPending) && <LoadingMessage />}
        {(tables.isLoadingError || orders.isLoadingError) && (
          <ErrorMessage title="Couldn't load tables" />
        )}
        {tables.data?.length === 0 && (
          <StatusMessage
            icon={Armchair}
            title="No tables yet"
            action={
              <Button asChild size="lg">
                <Link href={ROUTES.TABLES}>Add tables</Link>
              </Button>
            }
          />
        )}
        {tables.data && orders.data && (
          <TablePickerFloor
            tables={tables.data}
            activeOrders={orders.data.filter(
              (order) => order.status === ORDER_STATUS.ACTIVE,
            )}
            now={orders.dataUpdatedAt}
            selectedTableId={tableId}
            onPick={pickTable}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
