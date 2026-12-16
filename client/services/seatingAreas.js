import axios from "axios";
import { API_URL } from "../constants/API";

export const getSeatingAreas = async () => {
  const res = await axios({
    url: API_URL.GET_SEATING_AREAS.url,
    method: API_URL.GET_SEATING_AREAS.type,
  });
  return res.data;
};

export const createSeatingArea = async (payload) => {
  const res = await axios({
    url: API_URL.CREATE_SEATING_AREA.url,
    method: API_URL.CREATE_SEATING_AREA.type,
    data: payload,
  });
  return res.data;
};

export const updateSeatingArea = async (id, payload) => {
  const res = await axios({
    url: `${API_URL.UPDATE_SEATING_AREA.url}/${id}`,
    method: API_URL.UPDATE_SEATING_AREA.type,
    data: payload,
  });
  return res.data;
};

export const deleteSeatingArea = async (id) => {
  const res = await axios({
    url: `${API_URL.DELETE_SEATING_AREA.url}/${id}`,
    method: API_URL.DELETE_SEATING_AREA.type,
  });
  return res.data;
};
