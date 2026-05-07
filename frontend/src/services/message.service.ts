import API from "./api";

export const sendMessage = async (payload: { sender_id: number; receiver_id: number; message: string }) => {
  const response = await API.post("/messages/send", payload);
  return response.data;
};

export const getConversation = async (senderId: number, receiverId: number) => {
  const response = await API.get(`/messages/conversation/${senderId}/${receiverId}`);
  return response.data;
};
