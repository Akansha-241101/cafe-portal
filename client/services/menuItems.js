import axios from "axios";
import { API_URL } from "../constants/API";

export const getMenuItems = async () => {
  try {
    const res = await axios({
      url: API_URL.GET_MENU_ITEMS.url,
      method: API_URL.GET_MENU_ITEMS.type,
    });
    return res.data;
  } catch (error) {
    console.error("Failed to get menu items:", error);
    throw error;
  }
};

export const createMenuItem = async (payload) => {
  try {
    const res = await axios({
      url: API_URL.CREATE_MENU_ITEM.url,
      method: API_URL.CREATE_MENU_ITEM.type,
      data: payload,
    });
    return res.data;
  } catch (error) {
    console.error("Failed to create menu item:", error);
    throw error;
  }
};

export const updateMenuItem = async (id, payload) => {
  try {
    const res = await axios({
      url: `${API_URL.UPDATE_MENU_ITEM.url}/${id}`,
      method: API_URL.UPDATE_MENU_ITEM.type,
      data: payload,
    });
    return res.data;
  } catch (error) {
    console.error("Failed to update menu item:", error);
    throw error;
  }
};

export const deleteMenuItem = async (id) => {
  try {
    const res = await axios({
      url: `${API_URL.DELETE_MENU_ITEM.url}/${id}`,
      method: API_URL.DELETE_MENU_ITEM.type,
    });
    return res.data;
  } catch (error) {
    console.error("Failed to delete menu item:", error);
    throw error;
  }
};
