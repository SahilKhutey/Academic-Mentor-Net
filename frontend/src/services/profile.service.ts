import API from "./api";

export const getProfiles = async () => {
  const response = await API.get("/profiles");
  return response.data;
};

export const getProfileById = async (id: number) => {
  const response = await API.get(`/profiles/${id}`);
  return response.data;
};

export const createProfile = async (payload: any) => {
  const response = await API.post("/profiles/create", payload);
  return response.data;
};

export const updateProfile = async (id: number, payload: any) => {
  const response = await API.put(`/profiles/${id}`, payload);
  return response.data;
};
