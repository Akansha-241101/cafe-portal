import axios from "axios";
import { API_URL } from "../constants/API";

export const getOrders = async (tableId) => {
  try {
    const res = await axios({
      url: API_URL.GET_ORDERS.url,
      method: API_URL.GET_ORDERS.type,
      params: tableId ? { table_id: tableId } : undefined,
    });
    return res.data;
  } catch (error) {
    console.error("Failed to get orders:", error);
    throw error;
  }
};

export const getOrder = async (id) => {
  try {
    const res = await axios({
      url: `${API_URL.GET_ORDER.url}/${id}`,
      method: API_URL.GET_ORDER.type,
    });
    return res.data;
  } catch (error) {
    console.error("Failed to get order:", error);
    throw error;
  }
};

export const createOrder = async (payload) => {
  try {
    const res = await axios({
      url: API_URL.CREATE_ORDER.url,
      method: API_URL.CREATE_ORDER.type,
      data: payload,
    });
    return res.data;
  } catch (error) {
    console.error("Failed to create order:", error);
    throw error;
  }
};

export const updateOrder = async (id, payload) => {
  try {
    const res = await axios({
      url: `${API_URL.UPDATE_ORDER.url}/${id}`,
      method: API_URL.UPDATE_ORDER.type,
      data: payload,
    });
    return res.data;
  } catch (error) {
    console.error("Failed to update order:", error);
    throw error;
  }
};

export const getBill = async (id) => {
  try {
    const res = await axios({
      url: `${API_URL.GET_BILL.url}/${id}/bill`,
      method: API_URL.GET_BILL.type,
    });
    return res.data;
  } catch (error) {
    console.error("Failed to get bill:", error);
    throw error;
  }
};
