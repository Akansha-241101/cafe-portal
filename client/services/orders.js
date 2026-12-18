import axios from "axios";
import { API_URL } from "../constants/API";

// Get all orders, newest first
export const getOrders = async () => {
  const res = await axios({
    url: API_URL.GET_ORDERS.url,
    method: API_URL.GET_ORDERS.type,
  });
  return res.data;
};

export const createOrder = async (payload) => {
  const res = await axios({
    url: API_URL.CREATE_ORDER.url,
    method: API_URL.CREATE_ORDER.type,
    data: payload,
  });
  return res.data;
};

// Change the status of an order by id
export const updateOrder = async (id, payload) => {
  const res = await axios({
    url: `${API_URL.UPDATE_ORDER.url}/${id}`,
    method: API_URL.UPDATE_ORDER.type,
    data: payload,
  });
  return res.data;
};

// Get the bill of an order: order, items and total
export const getBill = async (id) => {
  const res = await axios({
    url: `${API_URL.GET_BILL.url}/${id}/bill`,
    method: API_URL.GET_BILL.type,
  });
  return res.data;
};
