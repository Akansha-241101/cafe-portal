"use client";

import { Pencil, Trash2 } from "lucide-react";
import StatusMessage from "@/components/StatusMessage";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// Card with a list table plus edit/delete actions per row.
// `columns`: [{ key, label, className?, render: (row) => node }]
// `list` is the query; `rows` optionally overrides its data (e.g. sorted).
export default function ActionTable({
  columns,
  list,
  rows = list.data ?? [],
  emptyText,
  onEdit,
  onDelete,
}) {
  return (
    <Card>
      <CardContent>
        {list.isLoading ? <StatusMessage text="Loading…" /> : null}
        {list.error ? (
          <StatusMessage
            text="Couldn't load this list."
            onRetry={list.refetch}
          />
        ) : null}
        {list.isSuccess && rows.length === 0 ? (
          <StatusMessage text={emptyText} />
        ) : null}
        {!list.error && rows.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow>
                {columns.map((col) => (
                  <TableHead key={col.key} className={col.className}>
                    {col.label}
                  </TableHead>
                ))}
                <TableHead className="w-24 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.id}>
                  {columns.map((col) => (
                    <TableCell key={col.key} className={col.className}>
                      {col.render(row)}
                    </TableCell>
                  ))}
                  <TableCell className="text-right">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-lg"
                      aria-label={`Edit ${row.name}`}
                      onClick={() => onEdit(row)}
                    >
                      <Pencil aria-hidden="true" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-lg"
                      aria-label={`Delete ${row.name}`}
                      onClick={() => onDelete(row)}
                    >
                      <Trash2 aria-hidden="true" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : null}
      </CardContent>
    </Card>
  );
}
