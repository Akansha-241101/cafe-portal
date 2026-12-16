import axios from "axios";
import { API_URL } from "../constants/API";

export const getTables = async () => {
  const res = await axios({
    url: API_URL.GET_TABLES.url,
    method: API_URL.GET_TABLES.type,
  });
  return res.data;
};

export const createTable = async (payload) => {
  const res = await axios({
    url: API_URL.CREATE_TABLE.url,
    method: API_URL.CREATE_TABLE.type,
    data: payload,
  });
  return res.data;
};

export const updateTable = async (id, payload) => {
  const res = await axios({
    url: `${API_URL.UPDATE_TABLE.url}/${id}`,
    method: API_URL.UPDATE_TABLE.type,
    data: payload,
  });
  return res.data;
};

export const deleteTable = async (id) => {
  const res = await axios({
    url: `${API_URL.DELETE_TABLE.url}/${id}`,
    method: API_URL.DELETE_TABLE.type,
  });
  return res.data;
};
