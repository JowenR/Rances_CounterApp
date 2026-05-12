import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Mono:wght@400;500&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  .app {
    min-height: 100vh;
    background: #0a0a0a;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'DM Mono', monospace;
    padding: 2rem;
  }

  .container {
    width: 100%;
    max-width: 480px;
  }

  .header {
    text-align: center;
    margin-bottom: 3rem;
  }

  .title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 56px;
    letter-spacing: 0.08em;
    color: #f0f0f0;
    line-height: 1;
  }

  .subtitle {
    font-size: 11px;
    color: #555;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    margin-top: 6px;
  }

  .counter-card {
    background: #111;
    border: 1px solid #222;
    border-radius: 4px;
    padding: 2.5rem 2rem;
    margin-bottom: 1rem;
    position: relative;
    overflow: hidden;
    transition: border-color 0.3s;
  }

  .counter-card.reached {
    border-color: #d4f04a;
  }

  .counter-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    background: #d4f04a;
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.4s ease;
  }

  .counter-card.reached::before {
    transform: scaleX(1);
  }

  .count-number {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 120px;
    line-height: 1;
    text-align: center;
    color: #f0f0f0;
    letter-spacing: -2px;
    transition: color 0.3s;
    display: block;
  }

  .count-number.reached {
    color: #d4f04a;
  }

  .goal-badge {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    margin-top: 1rem;
    padding: 8px 16px;
    background: #d4f04a;
    color: #0a0a0a;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    border-radius: 2px;
    animation: popIn 0.25s ease;
  }

  @keyframes popIn {
    from { opacity: 0; transform: scale(0.9); }
    to   { opacity: 1; transform: scale(1); }
  }

  .btn-grid {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 8px;
    margin-top: 1.5rem;
  }

  .btn {
    padding: 14px 8px;
    font-family: 'DM Mono', monospace;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    border: 1px solid #2a2a2a;
    border-radius: 3px;
    cursor: pointer;
    transition: all 0.15s ease;
    background: transparent;
    color: #888;
  }

  .btn:hover { border-color: #444; color: #ccc; background: #1a1a1a; }
  .btn:active { transform: scale(0.97); }

  .btn-dec { color: #e05c5c; border-color: #2a1a1a; }
  .btn-dec:hover { background: #1a0f0f; border-color: #e05c5c; color: #e05c5c; }

  .btn-inc { color: #d4f04a; border-color: #1e2208; }
  .btn-inc:hover { background: #161a08; border-color: #d4f04a; color: #d4f04a; }

  .message-card {
    background: #111;
    border: 1px solid #222;
    border-radius: 4px;
    padding: 1.5rem 2rem;
  }

  .field-label {
    font-size: 10px;
    color: #444;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    margin-bottom: 10px;
  }

  .msg-input {
    width: 100%;
    background: #0a0a0a;
    border: 1px solid #222;
    border-radius: 3px;
    padding: 12px 14px;
    font-family: 'DM Mono', monospace;
    font-size: 14px;
    color: #f0f0f0;
    outline: none;
    transition: border-color 0.2s;
    margin-bottom: 14px;
  }

  .msg-input::placeholder { color: #333; }
  .msg-input:focus { border-color: #444; }

  .msg-output {
    min-height: 48px;
    padding: 12px 14px;
    background: #0a0a0a;
    border: 1px dashed #1e1e1e;
    border-radius: 3px;
    font-size: 14px;
    color: #f0f0f0;
    word-break: break-word;
    line-height: 1.6;
    transition: border-color 0.2s;
  }

  .msg-output.has-text {
    border-style: solid;
    border-color: #2a2a2a;
  }

  .msg-placeholder {
    color: #2a2a2a;
    font-style: italic;
  }
`;

export default function CounterApp() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");
  const reached = count >= 5;

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <div className="container">
          <div className="header">
            <h1 className="title">Counter</h1>
            <p className="subtitle">Track your progress</p>
          </div>

          <div className={`counter-card ${reached ? "reached" : ""}`}>
            <span className={`count-number ${reached ? "reached" : ""}`}>
              {count}
            </span>

            {reached && (
              <div className="goal-badge">
                ★ Goal Reached!
              </div>
            )}

            <div className="btn-grid">
              <button className="btn btn-dec" onClick={() => setCount(c => c - 1)}>
                − Decrease
              </button>
              <button className="btn" onClick={() => setCount(0)}>
                ↺ Reset
              </button>
              <button className="btn btn-inc" onClick={() => setCount(c => c + 1)}>
                + Increase
              </button>
            </div>
          </div>

          <div className="message-card">
            <p className="field-label">Custom Message</p>
            <input
              className="msg-input"
              type="text"
              placeholder="Type something…"
              value={message}
              onChange={e => setMessage(e.target.value)}
            />
            <div className={`msg-output ${message ? "has-text" : ""}`}>
              {message
                ? message
                : <span className="msg-placeholder">Your message appears here…</span>
              }
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
