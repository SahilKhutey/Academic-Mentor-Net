import API from "./api";

export const addResearch = async (payload: { user_id: number; title: string; description: string; link?: string; year?: number }) => {
  const response = await API.post("/research/add", payload);
  return response.data;
};

export const getUserResearch = async (userId: number) => {
  const response = await API.get(`/research/user/${userId}`);
  return response.data;
};
