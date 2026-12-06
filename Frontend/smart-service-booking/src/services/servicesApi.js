import api from "./api";

export const getServices = async () => {
  const response = await api.get("/services");
  return response.data;
};

export const addService = async (serviceData) => {
  const response = await api.post("/add-service", serviceData);
  return response.data;
};

export const deleteService = async (id) => {
  const response = await api.delete(`/services/${id}`);
  return response.data;
};
