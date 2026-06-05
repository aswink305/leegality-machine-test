import DataService from "../data-service";
import api from "../api";
const getProductDetails = async (id) => {
  const url = `${api.productListUrl}/${id}`;
  try {
    const response = await DataService.get(url);
    return response.data;
  } catch (error) {
    console.error("Failed to fetch details:", error);
    throw error;
  }
};

export { getProductDetails };
