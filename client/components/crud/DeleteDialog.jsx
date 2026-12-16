"use client";

import ConfirmationModal from "@/components/ConfirmationModal";

// Delete confirmation that names the record. `crud` comes from useResourceCrud.
export default function DeleteDialog({ crud }) {
  return (
    <ConfirmationModal
      open={crud.deleteOpen}
      onOpenChange={crud.setDeleteOpen}
      title={`Delete ${crud.deleteRow?.name}?`}
      description="This cannot be undone."
      confirmLabel="Delete"
      confirmVariant="destructive"
      loading={crud.remove.isPending}
      onConfirm={() => crud.remove.mutate()}
    />
  );
}
