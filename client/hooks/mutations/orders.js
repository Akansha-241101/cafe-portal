import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { ORDER_STATUS } from "@/constants/orderStatus";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { ROUTES } from "@/constants/routes";
import { createOrder, updateOrder } from "@/services";
import { useCartStore } from "@/store/useCartStore";

// Places the order, empties the cart and opens the bill. All of it is here,
// not in Cart: on phones Cart disappears if its sheet is closed while saving,
// and a callback passed to mutate() would then never run.
export const useCreateOrder = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const clearCart = useCartStore((state) => state.clear);

  return useMutation({
    mutationFn: createOrder,
    onSuccess: (order) => {
      clearCart();
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.ORDERS });
      toast.success("Order placed");
      router.push(ROUTES.ORDER_BILL(order.id));
    },
    onError: () => toast.error("Couldn't place the order. Please try again."),
  });
};

// Closes or reopens an order: mutate({ status }).
export const useUpdateOrder = (id) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload) => updateOrder(id, payload),
    onSuccess: (order) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.BILL(String(id)) });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.ORDERS });
      toast.success(
        order.status === ORDER_STATUS.CLOSED
          ? "Order closed"
          : "Order reopened",
      );
    },
    onError: () => toast.error("Couldn't update the order. Please try again."),
  });
};
