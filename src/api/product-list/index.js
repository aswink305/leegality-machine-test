import DataService from "../data-service";
import api from "../api";
const getProducts = async (params) => {
  const filterUrl = `${params?.search ? `/search?q=${params?.search}` : params?.category ? `/category/${params?.category}` : ""}`;
  const url = `${api.productListUrl}${filterUrl}?limit=${params.limit}&skip=${params.skip}`;
  try {
    const response = await DataService.get(url);
    console.log("response>>>", response);
    return response.data;
  } catch (error) {
    console.error("Failed to fetch details:", error);
    throw error;
  }
};

export { getProducts };
