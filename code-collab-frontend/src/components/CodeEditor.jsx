"use client";

import { useState, useEffect, useCallback } from "react";
import { io } from "socket.io-client";
import dynamic from "next/dynamic";
import { javascript, javascriptLanguage } from "@codemirror/lang-javascript";
import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import { python } from "@codemirror/lang-python";
import { php } from "@codemirror/lang-php";
import { java } from "@codemirror/lang-java";
import { cpp } from "@codemirror/lang-cpp";
import { json } from "@codemirror/lang-json";
import { markdown } from "@codemirror/lang-markdown";
import { rust } from "@codemirror/lang-rust";
import { xml } from "@codemirror/lang-xml";
import { dracula } from "@uiw/codemirror-theme-dracula";
import { githubLight } from "@uiw/codemirror-theme-github";
import debounce from "lodash/debounce";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { autocompletion } from "@codemirror/autocomplete";

// Dynamically import CodeMirror
const CodeMirror = dynamic(() => import("@uiw/react-codemirror"), {
  ssr: false,
});

const socket = io(process.env.NEXT_PUBLIC_API_URL);

export default function CodeEditor({
  token,
  username,
  isDarkMode,
  toggleDarkMode,
}) {
  const [code, setCode] = useState("// Start coding here...\n");
  const [sessionId, setSessionId] = useState("");
  const [isConnected, setIsConnected] = useState(false);
  const [isInSession, setIsInSession] = useState(false);
  const [statusMessage, setStatusMessage] = useState("Connecting to server...");
  const [users, setUsers] = useState([]);
  const [language, setLanguage] = useState("javascript");

  // Socket.io event handlers
  useEffect(() => {
    socket.on("connect", () => {
      console.log("Connected to server, socket ID:", socket.id);
      setIsConnected(true);
      setStatusMessage("Connected to server");
    });

    socket.on("codeUpdate", (newCode) => {
      console.log("Received code update:", newCode);
      setCode(newCode);
    });

    socket.on("userList", (userList) => {
      console.log("Received user list:", userList);
      setUsers(userList);
    });

    socket.on("disconnect", () => {
      console.log("Disconnected from server");
      setIsConnected(false);
      setIsInSession(false);
      setUsers([]);
      setStatusMessage("Disconnected from server");
    });

    return () => {
      socket.off("connect");
      socket.off("codeUpdate");
      socket.off("userList");
      socket.off("disconnect");
    };
  }, []);

  // Debounced code change
  const debouncedCodeChange = useCallback(
    debounce((value, sessionId) => {
      if (isInSession) {
        socket.emit("codeChange", { sessionId, code: value });
      }
    }, 300),
    [isInSession]
  );

  const generateSessionId = () => {
    const id = Math.random().toString(36).substring(2, 10);
    setSessionId(id);
    setStatusMessage("Generated new session ID");
  };

  const handleJoinSession = () => {
    if (sessionId.trim() && username) {
      socket.emit("joinSession", { sessionId, username });
      setIsInSession(true);
      setStatusMessage(`Connected to session: ${sessionId}`);
    } else {
      toast.error(
        "Please enter a valid session ID and ensure you are logged in"
      );
    }
  };

  const handleLeaveSession = () => {
    if (isInSession) {
      socket.emit("leaveSession", sessionId);
      setIsInSession(false);
      setSessionId("");
      setCode("// Start coding here...\n");
      setUsers([]);
      setStatusMessage("Left session");
    }
  };

  const handleCodeChange = (value) => {
    setCode(value);
    debouncedCodeChange(value, sessionId);
  };

  const handleShareSession = () => {
    if (sessionId.trim()) {
      navigator.clipboard.writeText(sessionId);
      toast.success("Session ID copied to clipboard!");
    }
  };

  const getLanguageExtension = () => {
    switch (language) {
      case "html":
        return html();
      case "css":
        return css();
      case "python":
        return python();
      case "php":
        return php();
      case "java":
        return java();
      case "cpp":
        return cpp();
      case "json":
        return json();
      case "markdown":
        return markdown();
      case "rust":
        return rust();
      case "xml":
        return xml();
      default:
        return [javascript(), autocompletion()];
    }
  };

  return (
    <div className="container mx-auto p-4 flex gap-4">
      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme={isDarkMode ? "dark" : "light"}
      />
      {/* Main Editor Area */}
      <div className="flex-1">
        <div
          className={`${
            isDarkMode ? "bg-gray-800 text-white" : "bg-white text-black"
          } p-4 rounded-lg shadow-lg`}
        >
          <div className="mb-4 flex items-center gap-2">
            <input
              type="text"
              value={sessionId}
              onChange={(e) => setSessionId(e.target.value)}
              placeholder="Enter Session ID or Generate one"
              className={`p-2 flex-1 rounded ${
                isDarkMode ? "bg-gray-700 text-white" : "bg-gray-200 text-black"
              }`}
              disabled={isInSession}
            />
            <button
              onClick={generateSessionId}
              className={`px-4 py-2 rounded text-white ${
                isInSession ? "bg-green-400" : "bg-green-600 hover:bg-green-700"
              }`}
              disabled={isInSession}
            >
              Generate ID
            </button>
            {!isInSession ? (
              <button
                onClick={handleJoinSession}
                className={`px-4 py-2 rounded text-white ${
                  isConnected && sessionId.trim()
                    ? "bg-blue-600 hover:bg-blue-700"
                    : "bg-blue-400"
                }`}
              >
                Join Session
              </button>
            ) : (
              <>
                <button
                  onClick={handleLeaveSession}
                  className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                >
                  Leave Session
                </button>
                <button
                  onClick={handleShareSession}
                  className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700"
                >
                  Share Session
                </button>
              </>
            )}
          </div>
          <p
            className={`mt-2 text-sm ${
              statusMessage.includes("Disconnected")
                ? "text-red-400"
                : "text-green-400"
            }`}
          >
            {statusMessage}
          </p>
          <div className="flex items-center gap-2 mb-2">
            <label htmlFor="language" className="text-sm">
              Language:
            </label>
            <select
              id="language"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className={`p-1 rounded ${
                isDarkMode ? "bg-gray-700 text-white" : "bg-gray-200 text-black"
              }`}
            >
              <option value="javascript">JavaScript</option>
              <option value="html">HTML</option>
              <option value="css">CSS</option>
              <option value="php">PHP</option>
              <option value="java">Java</option>
              <option value="cpp">C++</option>
              <option value="json">JSON</option>
              <option value="xml">XML</option>
              <option value="rust">Rust</option>
              <option value="markdown">Markdown</option>
            </select>
          </div>
          <CodeMirror
            value={code}
            height="400px"
            extensions={getLanguageExtension()}
            theme={isDarkMode ? dracula : githubLight}
            onChange={handleCodeChange}
            options={{
              lineNumbers: true,
              tabSize: 2,
            }}
          />
        </div>
      </div>
      {/* Sidebar */}
      <div
        className={`${
          isDarkMode ? "bg-gray-700 text-white" : "bg-gray-200 text-black"
        } w-64 p-4 rounded-lg shadow-lg`}
      >
        <h2 className="text-lg font-bold mb-2">Connected Users</h2>
        <ul className="list-disc pl-4">
          {users.map((user, index) => (
            <li key={index} className="text-sm">
              {user}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
