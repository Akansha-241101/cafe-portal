import axios from "axios";
import { API_URL } from "../constants/API";

export const getTables = async () => {
  try {
    const res = await axios({
      url: API_URL.GET_TABLES.url,
      method: API_URL.GET_TABLES.type,
    });
    return res.data;
  } catch (error) {
    console.error("Failed to get tables:", error);
    throw error;
  }
};

export const createTable = async (payload) => {
  try {
    const res = await axios({
      url: API_URL.CREATE_TABLE.url,
      method: API_URL.CREATE_TABLE.type,
      data: payload,
    });
    return res.data;
  } catch (error) {
    console.error("Failed to create table:", error);
    throw error;
  }
};

export const updateTable = async (id, payload) => {
  try {
    const res = await axios({
      url: `${API_URL.UPDATE_TABLE.url}/${id}`,
      method: API_URL.UPDATE_TABLE.type,
      data: payload,
    });
    return res.data;
  } catch (error) {
    console.error("Failed to update table:", error);
    throw error;
  }
};

export const deleteTable = async (id) => {
  try {
    const res = await axios({
      url: `${API_URL.DELETE_TABLE.url}/${id}`,
      method: API_URL.DELETE_TABLE.type,
    });
    return res.data;
  } catch (error) {
    console.error("Failed to delete table:", error);
    throw error;
  }
};
