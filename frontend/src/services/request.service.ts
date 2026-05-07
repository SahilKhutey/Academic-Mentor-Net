import API from "./api";

export const createRequest = async (payload: any) => {
  const response = await API.post("/requests/create", payload);
  return response.data;
};

export const getUserRequests = async (userId: number) => {
  const response = await API.get(`/requests/user/${userId}`);
  return response.data;
};

export const acceptRequest = async (requestId: number) => {
  const response = await API.put(`/requests/accept/${requestId}`);
  return response.data;
};
