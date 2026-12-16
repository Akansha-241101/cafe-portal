import axios from "axios";
import { API_URL } from "../constants/API";

export const getMenuItems = async () => {
  const res = await axios({
    url: API_URL.GET_MENU_ITEMS.url,
    method: API_URL.GET_MENU_ITEMS.type,
  });
  return res.data;
};

export const createMenuItem = async (payload) => {
  const res = await axios({
    url: API_URL.CREATE_MENU_ITEM.url,
    method: API_URL.CREATE_MENU_ITEM.type,
    data: payload,
  });
  return res.data;
};

export const updateMenuItem = async (id, payload) => {
  const res = await axios({
    url: `${API_URL.UPDATE_MENU_ITEM.url}/${id}`,
    method: API_URL.UPDATE_MENU_ITEM.type,
    data: payload,
  });
  return res.data;
};

export const deleteMenuItem = async (id) => {
  const res = await axios({
    url: `${API_URL.DELETE_MENU_ITEM.url}/${id}`,
    method: API_URL.DELETE_MENU_ITEM.type,
  });
  return res.data;
};
