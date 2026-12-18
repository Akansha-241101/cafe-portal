// Order status values, exactly as the server stores and returns them.
export const ORDER_STATUS = {
  ACTIVE: "active",
  CLOSED: "closed",
};

// Choices of the filter on the orders page: a status, or every order.
export const ORDER_FILTER = {
  ACTIVE: ORDER_STATUS.ACTIVE,
  CLOSED: ORDER_STATUS.CLOSED,
  ALL: "all",
};
