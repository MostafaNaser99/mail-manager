import { useState } from 'react'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL;

// The four possible email categories
const CATEGORIES = {
  marketing: {
    label: "Marketing",
    description: "Promotions, advertisements, and special offers.",
    icon: "📣",
    color: "#b45309",
    background: "#fff7ed",
  },
  social: {
    label: "Social",
    description: "Social notifications, messages, and interactions.",
    icon: "👥",
    color: "#7c3aed",
    background: "#f5f3ff",
  },
  work: {
    label: "Work",
    description: "Professional messages and work-related updates.",
    icon: "💼",
    color: "#1d4ed8",
    background: "#eff6ff",
  },
  other: {
    label: "Other",
    description: "An email that doesn't fit the other categories.",
    icon: "✉️",
    color: "#047857",
    background: "#ecfdf5",
  },
};



function App() {
  
  const [email, setEmail] = useState("");
  const [result, setResult] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!email.trim()) return;

    try{
      const category = await sendInput(email);
      setResult(CATEGORIES[category]);
    }
    catch(error) {
      console.error("Failed to classify email:", error);
      setResult("Something went wrong. Please try again.");
    }
  }
  
   async function sendInput(email) {
    const response = await fetch(`${API_URL}/api/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ input:email }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.detail || "Request failed");
    }

    return data.output;
  }

  return (
    <div className="app">
      <header className="header">
        <a className="logo" href="/" aria-label="Mail Manager home">
          <span className="logo-icon">✉</span>
          <span>Mail Manager</span>
        </a>

        <a
          className="github-button"
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>GitHub</span>
          <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main className="main-content">
        <div className="intro">
          <p className="eyebrow">YOUR INBOX, ORGANIZED</p>
          <h1>Every email has its place.</h1>
          <p className="subtitle">
            Paste an email below and find out where it belongs.
          </p>
        </div>

        <form className="email-card" onSubmit={handleSubmit}>
          <label htmlFor="email-body">Email content</label>

          <textarea
            id="email-body"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setResult(null);
            }}
            placeholder="Paste the email subject and body here..."
            required
          />

          <div className="form-footer">
            <span className="helper-text">
              Your email goes here for classification.
            </span>

            <button type="submit" disabled={!email.trim()}>
              Detect category <span aria-hidden="true">→</span>
            </button>
          </div>

          {result && (
            <section
              className="result-card"
              style={{
                "--category-color": result.color,
                "--category-background": result.background,
              }}
              aria-live="polite"
            >
              <div className="result-icon">{result.icon}</div>

              <div>
                <p className="result-label">DETECTED CATEGORY</p>
                <h2>{result.label}</h2>
                <p className="result-description">
                  {result.description}
                </p>
              </div>
            </section>
          )}
        </form>

      </main>
    </div>
  );
}

export default App
