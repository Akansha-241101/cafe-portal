import axios from "axios";
import { API_URL } from "../constants/API";

export const getCategories = async () => {
  try {
    const res = await axios({
      url: API_URL.GET_CATEGORIES.url,
      method: API_URL.GET_CATEGORIES.type,
    });
    return res.data;
  } catch (error) {
    console.error("Failed to get categories:", error);
    throw error;
  }
};

export const createCategory = async (payload) => {
  try {
    const res = await axios({
      url: API_URL.CREATE_CATEGORY.url,
      method: API_URL.CREATE_CATEGORY.type,
      data: payload,
    });
    return res.data;
  } catch (error) {
    console.error("Failed to create category:", error);
    throw error;
  }
};

export const updateCategory = async (id, payload) => {
  try {
    const res = await axios({
      url: `${API_URL.UPDATE_CATEGORY.url}/${id}`,
      method: API_URL.UPDATE_CATEGORY.type,
      data: payload,
    });
    return res.data;
  } catch (error) {
    console.error("Failed to update category:", error);
    throw error;
  }
};

export const deleteCategory = async (id) => {
  try {
    const res = await axios({
      url: `${API_URL.DELETE_CATEGORY.url}/${id}`,
      method: API_URL.DELETE_CATEGORY.type,
    });
    return res.data;
  } catch (error) {
    console.error("Failed to delete category:", error);
    throw error;
  }
};
