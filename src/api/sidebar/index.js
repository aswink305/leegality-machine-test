import DataService from "../data-service";
import api from "../api";
const getCategory = async () => {
  const url = `${api.categoryUrl}`;
  try {
    const response = await DataService.get(url);
    console.log("response>>>", response);
    return response.data;
  } catch (error) {
    console.error("Failed to fetch details:", error);
    throw error;
  }
};

export { getCategory };
