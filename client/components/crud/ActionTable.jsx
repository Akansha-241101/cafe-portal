"use client";

import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";

// Card with a list table plus edit/delete actions per row.
// `columns`: [{ key, label, className?, render: (row) => node }]
export default function ActionTable({
  columns,
  rows,
  isLoading,
  error,
  onEdit,
  onDelete,
}) {
  const isEmpty = !isLoading && !error && rows.length === 0;

  return (
    <Card>
      <CardContent className="pt-6">
        {isLoading ? <p className="text-sm text-muted-foreground">Loading…</p> : null}
        {error ? (
          <p className="text-sm text-destructive">Failed to load. Is the API running?</p>
        ) : null}
        {isEmpty ? <p className="text-sm text-muted-foreground">Nothing here yet.</p> : null}
        {!error && rows.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow>
                {columns.map((col) => (
                  <TableHead key={col.key} className={col.className}>
                    {col.label}
                  </TableHead>
                ))}
                <TableHead className="w-28 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.id}>
                  {columns.map((col) => (
                    <TableCell key={col.key}>{col.render(row)}</TableCell>
                  ))}
                  <TableCell className="text-right">
                    <Button type="button" variant="ghost" size="icon-sm" aria-label="Edit" onClick={() => onEdit(row)}>
                      <Pencil aria-hidden="true" />
                    </Button>
                    <Button type="button" variant="ghost" size="icon-sm" aria-label="Delete" onClick={() => onDelete(row.id)}>
                      <Trash2 className="text-destructive" aria-hidden="true" />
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
