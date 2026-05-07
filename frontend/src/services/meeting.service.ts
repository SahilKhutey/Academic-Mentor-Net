import API from "./api";

export const scheduleMeeting = async (payload: { student_id: number; mentor_id: number; title: string; date: string; description?: string }) => {
  const response = await API.post("/meetings/schedule", payload);
  return response.data;
};

export const getMyMeetings = async (userId: number, role: string) => {
  const response = await API.get(`/meetings/user/${userId}`, { params: { role } });
  return response.data;
};

export const updateMeetingStatus = async (meetingId: number, status: string) => {
  const response = await API.put(`/meetings/status/${meetingId}`, null, { params: { status } });
  return response.data;
};
