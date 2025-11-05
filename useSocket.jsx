// Utilities/useSocket.js
import { useEffect, useRef } from "react";
import { io } from "socket.io-client";
import { API_BASE_URL, API_VERSION } from "./useBaseURL";
// const API = import.meta.env.VITE_API_URL;

const socketInstance = io(API_BASE_URL); // Reuse one instance across your app

const useSocket = (eventKey, callback) => {
  const callbackRef = useRef(callback);
  // console.log(socketInstance);
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  useEffect(() => {
    if (eventKey && callbackRef.current) {
      const listener = (...args) => callbackRef.current(...args);
      socketInstance.on(eventKey, listener);

      return () => {
        socketInstance.off(eventKey, listener);
      };
    }
  }, [eventKey]);

  const emit = (key, payload) => {
    socketInstance.emit(key, payload);
  };

  return { emit, socket: socketInstance };
};

export default useSocket;
