import axios from "axios";
import { API_URL } from "../constants/API";

export const getSeatingAreas = async () => {
  try {
    const res = await axios({
      url: API_URL.GET_SEATING_AREAS.url,
      method: API_URL.GET_SEATING_AREAS.type,
    });
    return res.data;
  } catch (error) {
    console.error("Failed to get seating areas:", error);
    throw error;
  }
};

export const createSeatingArea = async (payload) => {
  try {
    const res = await axios({
      url: API_URL.CREATE_SEATING_AREA.url,
      method: API_URL.CREATE_SEATING_AREA.type,
      data: payload,
    });
    return res.data;
  } catch (error) {
    console.error("Failed to create seating area:", error);
    throw error;
  }
};

export const updateSeatingArea = async (id, payload) => {
  try {
    const res = await axios({
      url: `${API_URL.UPDATE_SEATING_AREA.url}/${id}`,
      method: API_URL.UPDATE_SEATING_AREA.type,
      data: payload,
    });
    return res.data;
  } catch (error) {
    console.error("Failed to update seating area:", error);
    throw error;
  }
};

export const deleteSeatingArea = async (id) => {
  try {
    const res = await axios({
      url: `${API_URL.DELETE_SEATING_AREA.url}/${id}`,
      method: API_URL.DELETE_SEATING_AREA.type,
    });
    return res.data;
  } catch (error) {
    console.error("Failed to delete seating area:", error);
    throw error;
  }
};
