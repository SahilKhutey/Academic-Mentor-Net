import API from "./api";

export const searchProfiles = async (params: { keyword?: string; institution?: string; domain?: string }) => {
  const response = await API.get("/search", { params });
  return response.data;
};
