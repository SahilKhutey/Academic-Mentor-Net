import API from "./api";

export const getNotifications = async (userId: number) => {
  const response = await API.get(`/notifications/${userId}`);
  return response.data;
};

export const markAsRead = async (notificationId: number) => {
  const response = await API.put(`/notifications/read/${notificationId}`);
  return response.data;
};
