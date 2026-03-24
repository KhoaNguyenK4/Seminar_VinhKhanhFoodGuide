// src/services/foodService.js

import axios from "axios";
import API_BASE_URL from "../config/api";

const FOOD_API = `${API_BASE_URL}/api/foods`;

export const getFoodByLang = async (foodId, lang = "vi") => {
  try {
    const response = await axios.get(`${FOOD_API}/${foodId}`, {
      params: { lang },
    });

    return response.data;
  } catch (error) {
    console.log("Food API Error:", error);
    throw error;
  }
};