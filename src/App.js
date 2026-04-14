import { useState } from "react";

function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [tone, setTone] = useState("trendy");

  const generateCaption = async () => {
    const response = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gemma:2b",
        prompt: `Write a ${tone} Instagram caption with hashtags for: ${input}`,
        stream: false,
      }),
    });

    const data = await response.json();
    setResult(data.response);
  };

  return (
    <div
      style={{
        padding: "40px",
        fontFamily: "Arial",
        maxWidth: "600px",
        margin: "0 auto",
        textAlign: "center",
        backgroundColor: "#f6f1e7", // warm beige
        minHeight: "100vh",
        color: "#3b3b3b",
      }}
    >
      <h1 style={{ color: "#5c4b3b" }}>AI Caption Generator</h1>

      <input
        type="text"
        placeholder="Describe your post..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginTop: "10px",
          borderRadius: "10px",
          border: "1px solid #d6c7b2",
          backgroundColor: "#fffaf3",
        }}
      />

      <br /><br />

      <select
        value={tone}
        onChange={(e) => setTone(e.target.value)}
        style={{
          padding: "12px",
          width: "100%",
          borderRadius: "10px",
          border: "1px solid #d6c7b2",
          backgroundColor: "#fffaf3",
        }}
      >
        <option value="trendy">Trendy</option>
        <option value="luxury">Luxury</option>
        <option value="funny">Funny</option>
      </select>

      <button
        onClick={generateCaption}
        style={{
          padding: "12px",
          marginTop: "15px",
          cursor: "pointer",
          backgroundColor: "#8a7b6d", // muted brown
          color: "white",
          border: "none",
          borderRadius: "10px",
          width: "100%",
        }}
      >
        Generate Caption
      </button>

      <p
        style={{
          marginTop: "20px",
          whiteSpace: "pre-wrap",
          backgroundColor: "#fffaf3",
          padding: "15px",
          borderRadius: "10px",
          border: "1px solid #e5d8c7",
        }}
      >
        {result}
      </p>
    </div>
  );
}

export default App;