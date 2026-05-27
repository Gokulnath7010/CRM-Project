import {
    useEffect,
    useRef,
    useState,
} from "react";

import "../styles/ChatPage.css";

function ChatPage() {

    const [messages, setMessages] =
        useState([]);

    const [input, setInput] =
        useState("");

    const socketRef =
        useRef(null);

    const messagesEndRef =
        useRef(null);

    const currentUser =
        localStorage.getItem(
            "username"
        ) || "You";

    // AUTO SCROLL

    useEffect(() => {

        messagesEndRef.current
            ?.scrollIntoView({
                behavior: "smooth",
            });

    }, [messages]);

    // SOCKET

    useEffect(() => {

        socketRef.current =
            new WebSocket(
                "ws://127.0.0.1:8000/ws/chat/"
            );

        socketRef.current.onmessage =
            (event) => {

                const data =
                    JSON.parse(event.data);

                setMessages((prev) => [

                    ...prev,

                    {
                        sender:
                            data.sender,

                        message:
                            data.message,
                    }
                ]);
            };

        socketRef.current.onclose =
            () => {

                console.log(
                    "WebSocket disconnected"
                );
            };

        return () => {

            if (socketRef.current) {

                socketRef.current.close();
            }
        };

    }, []);

    // SEND

    const sendMessage = () => {

        if (
            input.trim() === ""
        ) return;

        socketRef.current.send(

            JSON.stringify({

                sender:
                    currentUser,

                message:
                    input,
            })
        );

        setInput("");
    };

    return (

        <div className="chat-page">

            {/* SIDEBAR */}

            <div className="chat-sidebar">

                <div className="chat-sidebar-header">

                    <h2>
                        Team Chat
                    </h2>

                    <p>
                        Enterprise
                        Collaboration
                    </p>

                </div>

                <div className="chat-online-users">

                    <div className="online-user">

                        <span className="online-dot" />

                        Global Team

                    </div>

                </div>

            </div>

            {/* MAIN */}

            <div className="chat-main">

                {/* HEADER */}

                <div className="chat-header">

                    <div>

                        <h1>
                            Global Workspace
                        </h1>

                        <p>
                            Realtime company
                            collaboration
                        </p>

                    </div>

                </div>

                {/* CHAT BOX */}

                <div className="chat-box">

                    {
                        messages.map(
                            (
                                msg,
                                index
                            ) => (

                                <div

                                    key={index}

                                    className={
                                        msg.sender ===
                                        currentUser

                                        ? "message-row own"

                                        : "message-row"
                                    }
                                >

                                    <div className="chat-message">

                                        <div className="message-user">

                                            {
                                                msg.sender
                                            }

                                        </div>

                                        <div className="message-text">

                                            {
                                                msg.message
                                            }

                                        </div>

                                    </div>

                                </div>
                            )
                        )
                    }

                    <div
                        ref={messagesEndRef}
                    />

                </div>

                {/* INPUT */}

                <div className="chat-input-section">

                    <input

                        type="text"

                        placeholder="Type message..."

                        value={input}

                        onChange={(e) =>
                            setInput(
                                e.target.value
                            )
                        }

                        className="chat-input"

                        onKeyDown={(e) => {

                            if (
                                e.key ===
                                "Enter"
                            ) {

                                sendMessage();
                            }
                        }}
                    />

                    <button
                        onClick={sendMessage}
                        className="chat-btn"
                    >

                        Send

                    </button>

                </div>

            </div>

        </div>
    );
}

export default ChatPage;