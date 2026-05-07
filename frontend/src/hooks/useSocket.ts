import { useEffect, useState } from 'react';
import { getSocket, disconnectSocket } from '../lib/socket';
import { Socket } from 'socket.io-client';

export const useSocket = (userId: number | null) => {
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    if (userId) {
      const s = getSocket(userId);
      setSocket(s);

      return () => {
        disconnectSocket();
      };
    }
  }, [userId]);

  return socket;
};
