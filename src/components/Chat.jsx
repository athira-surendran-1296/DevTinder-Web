import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { createSocketConnection } from "../utils/socket";
import { useSelector } from "react-redux";
import axios from "axios";
import { BASE_URL, GET_CHAT } from "../utils/constants";
import { formatTime } from "../utils/helper";

const Chat = () => {
  const { targetUserId } = useParams();
  const loggedInUser = useSelector((store) => store.user);
  const [messages, setMessages] = useState([]);
  const [newMsg, setNewMsg] = useState("");
  const [targetUser, setTargetUser] = useState(null);
  const bottomRef = useRef(null);

  const fetchPreviousChats = async () => {
    try {
      const res = await axios.get(BASE_URL + GET_CHAT + targetUserId, {
        withCredentials: true,
      });
      if (res.data?.participants) {
        const targetUser = res.data?.participants.filter(
          (participant) => participant._id !== loggedInUser?._id,
        );
        setTargetUser({
          name: targetUser[0].firstName + " " + targetUser[0].lastName,
          photoUrl: targetUser[0].photoUrl,
        });
      }
      if (res?.data?.messages?.length > 0) {
        const messages = res?.data?.messages.map((message) => ({
          _id: message._id,
          fromUserId: message.senderId._id,
          from: message.senderId.firstName,
          text: message.text,
          time: formatTime(message.createdAt),
        }));
        setMessages(messages);
      }
    } catch (err) {}
  };

  useEffect(() => {
    fetchPreviousChats();
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (!targetUserId || !loggedInUser?._id) return;

    // As soon as the page loads socket connection is established
    const socket = createSocketConnection();

    socket.emit("joinChat", {
      loggedInUser,
      targetUserId,
    });

    socket.on("receiveMessage", ({ fromUserId, _id, from, text, time }) => {
      setMessages((messages) => [
        ...messages,
        {
          _id,
          fromUserId,
          from,
          text,
          time,
        },
      ]);
    });

    return () => {
      socket.disconnect();
    };
  }, [loggedInUser?._id, targetUserId]);

  const handleSendMsg = () => {
    const socket = createSocketConnection();
    socket.emit("sendMessage", {
      fromUserId: loggedInUser?._id,
      targetUserId: targetUserId,
      from: loggedInUser?.firstName,
      text: newMsg,
    });
    setNewMsg("");
  };

  return (
    <div className="flex flex-col h-[80vh] max-w-2xl mx-auto bg-base-200 rounded-xl shadow-lg">
      {/* Header */}
      {targetUser && (
        <div className="flex items-center gap-4 p-4 bg-base-300 rounded-t-xl">
          <div className="avatar">
            <div className="w-10 rounded-full">
              <img src={targetUser?.photoUrl} alt="user" />
            </div>
          </div>
          <h2 className="font-semibold text-lg">{targetUser?.name}</h2>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => {
          return (
            <div
              key={message._id}
              className={`chat ${
                message.fromUserId !== loggedInUser?._id
                  ? "chat-start"
                  : "chat-end"
              }`}
            >
              <div
                className={`chat-bubble ${
                  message.fromUserId !== loggedInUser?._id
                    ? "chat-bubble-primary"
                    : "chat-bubble-secondary"
                }`}
              >
                {message.text}
              </div>
              <div className="chat-footer opacity-60 text-xs mt-1">
                {message.from} · {message.time}
              </div>
            </div>
          );
        })}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-base-300 rounded-b-xl">
        <div className="flex gap-2">
          <input
            value={newMsg}
            onChange={(e) => setNewMsg(e.target.value)}
            type="text"
            placeholder="Type a message..."
            className="input input-bordered w-full outline-0"
          />
          <button className="btn btn-primary" onClick={handleSendMsg}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chat;
