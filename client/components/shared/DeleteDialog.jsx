import HeadingText from "@/components/shared/HeadingText";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// Delete confirmation that names the record. `blockedReason` explains why a
// record that is in use can't be deleted, instead of letting the delete fail.
export default function DeleteDialog({
  name,
  blockedReason,
  pending,
  onConfirm,
  onClose,
}) {
  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            <HeadingText>
              {blockedReason ? `${name} is in use` : `Delete ${name}?`}
            </HeadingText>
          </DialogTitle>
          <DialogDescription>
            {blockedReason || "This cannot be undone."}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button type="button" variant="outline" size="lg" onClick={onClose}>
            {blockedReason ? "Close" : "Cancel"}
          </Button>
          {!blockedReason && (
            <Button
              type="button"
              variant="destructive"
              size="lg"
              disabled={pending}
              onClick={onConfirm}
            >
              {pending ? "Deleting…" : "Delete"}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
