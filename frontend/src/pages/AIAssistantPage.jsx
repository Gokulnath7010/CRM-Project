import {
    useState,
} from "react";

import api from "../api/axios";

import "../styles/AIAssistantPage.css";

function AIAssistantPage() {

    const [messages, setMessages] =
        useState([
            {
                sender: "AI",
                text:
                    "Hello! I am your ERP AI Assistant. How can I help you today?",
                time:
                    new Date().toLocaleTimeString(),
            },
        ]);

    const [input, setInput] =
        useState("");

    const [loading, setLoading] =
        useState(false);

    const sendMessage = async () => {

        if (input.trim() === "")
            return;

        const userMessage = {

            sender: "You",

            text: input,

            time:
                new Date().toLocaleTimeString(),
        };

        setMessages((prev) => [

            ...prev,

            userMessage,
        ]);

        setLoading(true);

        try {

            const response =
                await api.post(

                    "ai/chat/",

                    {
                        message: input,
                    }
                );

            const aiMessage = {

                sender: "AI",

                text:
                    response.data.reply
                    ||
                    response.data.error,

                time:
                    new Date().toLocaleTimeString(),
            };

            setMessages((prev) => [

                ...prev,

                aiMessage,
            ]);

        } catch (error) {

            setMessages((prev) => [

                ...prev,

                {

                    sender: "AI",

                    text:
                        "AI server error.",

                    time:
                        new Date().toLocaleTimeString(),
                },
            ]);
        }

        setLoading(false);

        setInput("");
    };

    return (

        <div className="ai-page">

            {/* HEADER */}

            <div className="ai-header">

                <div>

                    <h1>
                        AI ERP Assistant
                    </h1>

                    <p>
                        Your intelligent enterprise copilot
                    </p>

                </div>

            </div>

            {/* CHAT AREA */}

            <div className="ai-chat-container">

                <div className="ai-chat-box">

                    {
                        messages.map(
                            (msg, index) => (

                                <div

                                    key={index}

                                    className={
                                        msg.sender === "You"

                                        ? "message-row user-row"

                                        : "message-row ai-row"
                                    }
                                >

                                    <div
                                        className={
                                            msg.sender === "You"

                                            ? "message-avatar user-avatar"

                                            : "message-avatar ai-avatar"
                                        }
                                    >

                                        {
                                            msg.sender === "You"

                                            ? "Y"

                                            : "AI"
                                        }

                                    </div>

                                    <div
                                        className={
                                            msg.sender === "You"

                                            ? "message-bubble user-bubble"

                                            : "message-bubble ai-bubble"
                                        }
                                    >

                                        <div className="message-text">

                                            {msg.text}

                                        </div>

                                        <div className="message-time">

                                            {msg.time}

                                        </div>

                                    </div>

                                </div>
                            ))
                    }

                    {
                        loading && (

                            <div className="message-row ai-row">

                                <div className="message-avatar ai-avatar">
                                    AI
                                </div>

                                <div className="message-bubble ai-bubble">

                                    AI is thinking...

                                </div>

                            </div>
                        )
                    }

                </div>

                {/* INPUT */}

                <div className="ai-input-section">

                    <input

                        type="text"

                        placeholder="Ask your ERP AI assistant..."

                        value={input}

                        onChange={(e) =>
                            setInput(
                                e.target.value
                            )
                        }

                        className="ai-input"

                        onKeyDown={(e) => {

                            if (
                                e.key === "Enter"
                            ) {

                                sendMessage();
                            }
                        }}
                    />

                    <button

                        onClick={sendMessage}

                        className="ai-send-btn"
                    >

                        Send

                    </button>

                </div>

            </div>

        </div>
    );
}

export default AIAssistantPage;