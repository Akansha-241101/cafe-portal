import axios from "axios";
import { API_URL } from "../constants/API";

export const getCategories = async () => {
  const res = await axios({
    url: API_URL.GET_CATEGORIES.url,
    method: API_URL.GET_CATEGORIES.type,
  });
  return res.data;
};

export const createCategory = async (payload) => {
  const res = await axios({
    url: API_URL.CREATE_CATEGORY.url,
    method: API_URL.CREATE_CATEGORY.type,
    data: payload,
  });
  return res.data;
};

export const updateCategory = async (id, payload) => {
  const res = await axios({
    url: `${API_URL.UPDATE_CATEGORY.url}/${id}`,
    method: API_URL.UPDATE_CATEGORY.type,
    data: payload,
  });
  return res.data;
};

export const deleteCategory = async (id) => {
  const res = await axios({
    url: `${API_URL.DELETE_CATEGORY.url}/${id}`,
    method: API_URL.DELETE_CATEGORY.type,
  });
  return res.data;
};
