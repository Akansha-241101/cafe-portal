import axios from "axios";
import { API_URL } from "../constants/API";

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

export const updateOrder = async (id, payload) => {
  const res = await axios({
    url: `${API_URL.UPDATE_ORDER.url}/${id}`,
    method: API_URL.UPDATE_ORDER.type,
    data: payload,
  });
  return res.data;
};

export const getBill = async (id) => {
  const res = await axios({
    url: `${API_URL.GET_BILL.url}/${id}/bill`,
    method: API_URL.GET_BILL.type,
  });
  return res.data;
};
