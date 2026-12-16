"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter,
  DialogHeader, DialogTitle,
} from "@/components/ui/dialog";

// Delete confirmation that names the record. `crud` comes from useResourceCrud.
export default function DeleteDialog({ crud }) {
  const pending = crud.remove.isPending;

  return (
    <Dialog open={crud.deleteOpen} onOpenChange={(next) => { if (!pending) crud.setDeleteOpen(next); }}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete {crud.deleteRow?.name}?</DialogTitle>
          <DialogDescription>This cannot be undone.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="outline" size="lg" disabled={pending}>Cancel</Button>
          </DialogClose>
          <Button type="button" variant="destructive" size="lg" disabled={pending} onClick={() => crud.remove.mutate()}>
            {pending ? "Deleting…" : "Delete"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
