import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { io } from "socket.io-client";
import { socket } from "./socket/socket";

const ChatApp = () => {
  useEffect(() => {
    socket.connect();

    socket.on("connect", () => {
      console.log("Socket connected successfully: ", socket.id);
    });
    return () => {
      socket.disconnect();
    };
  }, []);
  return <div>ChatApp</div>;
};

export default ChatApp;
