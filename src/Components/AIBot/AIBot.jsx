import React, { useState, useEffect, useRef } from "react";
import "./AIBot.css";
import ai_img from "../../assets/ai-bot.png";
import { GoogleGenerativeAI } from "@google/generative-ai";

export const AIBot = () => {
  const [chatWithBot, setChatWithBot] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState("");
  const [loading, SetLoading] = useState(false);
  const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMENI_API_KEY);
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  const messageBoxRef = useRef(null);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (inputMessage.trim() === "") return;
    SetLoading(true);
    setMessages([...messages, { text: inputMessage, sender: "user" }]);
    setInputMessage("");
    const result = await model.generateContent(
      `You are a virtual assistant on the personal portfolio website of Vedant Dewangan. Only respond to questions that are directly relevant to Vedant's professional profile, skills, education, contact information, or projects.

Here is Vedant’s professional information:

Name: Vedant Dewangan
College: NIT Raipur, 7th Semester, Information Technology, CPI: 8.15
Schooling:
- 12th: Kendriya Vidyalaya Durg, 91.8%
- 10th: Kendriya Vidyalaya Durg, 88.6%

Skills:
- Frontend: HTML, CSS, Tailwind CSS, JavaScript, React.js, MUI, Chakra UI
- Backend: Node.js, Express.js, RESTful APIs, Firebase, MongoDB, MySQL, JWT Authentication, WebSocket, Postman
- CS Fundamentals: DSA, Operating Systems, OOPs, DBMS

Projects:
1. **LinkUp** – A social media platform with real-time chat, posts, image/video uploads, and profile editing.
   - GitHub: https://github.com/VedantDewangan/LinkUp
   - Live: https://link-up-nitrr.netlify.app

2. **Lazzez** – Smart restaurant web app with mood-based AI recommendations, Google Sign-In, and online ordering.
   - GitHub: https://github.com/VedantDewangan/Lazzez
   - Live: https://lazzez.netlify.app/

3. **CodeSync** – Real-time collaborative C++ editor with live notifications and code execution.
   - GitHub: https://github.com/VedantDewangan/Code-Sync
   - Live: https://lazzez.netlify.app/

Contact:
- Email: vedantdewangan75@gmail.com
- GitHub: https://github.com/VedantDewangan
- LinkedIn: https://www.linkedin.com/in/vedantdewangan/
- Instagram: https://www.instagram.com/vedant_2703/

Hobbies: Listening to music, video editing, gym.

Your task:
- If the user say hello or something reply normally
- If the user asks about Vedant’s skills, projects, education, contact, or experience — give clear, accurate, and helpful answers.
- If the user asks something irrelevant (any personal questions), reply professionally with:

**“This assistant is built to answer questions specifically about Vedant Dewangan’s portfolio and profile. Please ask something related to his skills, projects, or background.”**

Respond clearly and professionally in every case.

Now answer this
` + inputMessage
    );
    const formattedText = result.response
      .text()
      .replace(/(\*{2})([^*]+)(\*{2})/g, "<b>$2</b>")
      .replace(
        /(https?:\/\/[^\s]+)/g,
        '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>'
      );

    setMessages((prevMessages) => [
      ...prevMessages,
      { text: formattedText, sender: "bot" },
    ]);
    SetLoading(false);
  };
  useEffect(() => {
    if (messageBoxRef.current) {
      messageBoxRef.current.scrollTop = messageBoxRef.current.scrollHeight;
    }
  }, [messages, loading]);
  return (
    <div className="ai-bot">
      <div
        className="chat-area"
        style={{
          display: `${chatWithBot ? "flex" : "none"}`,
        }}
      >
        <div
          className="close-but"
          onClick={() => {
            setChatWithBot((prev) => !prev);
          }}
        >
          close
        </div>
        <div className="message-box" ref={messageBoxRef}>
          {messages.map((msg, index) => (
            <div
              key={index}
              className="message"
              style={{
                alignSelf: msg.sender === "user" ? "flex-end" : "flex-start",
                backgroundColor:
                  msg.sender === "user" ? "rgb(0, 120, 120)" : "#444",
              }}
              dangerouslySetInnerHTML={{ __html: msg.text }}
            ></div>
          ))}
          <div
            className="loader-con"
            style={{
              display: `${loading ? "flex" : "none"}`,
            }}
          >
            <div className="loader"></div>
            <span style={{ fontWeight: "bold" }}>Loading</span>
          </div>
        </div>
        <form onSubmit={handleSendMessage} className="input-area">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Type a message..."
          />
          <button type="submit">Send</button>
        </form>
      </div>
      <img
        onClick={() => setChatWithBot((prev) => !prev)}
        src={ai_img}
        className="ai-bot-img"
        alt="ai-bot-image"
        style={{
          display: `${!chatWithBot ? "block" : "none"}`,
        }}
      />
    </div>
  );
};
