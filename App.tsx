import { useState } from "react";

export default function App() {
  const [activeTab, setActiveTab] = useState("recap");

  return (
    <main className="app">
      <header className="header">
        <div className="brand">
          <div className="brand-icon">C</div>
          <div>
            <h1>CineVerse</h1>
            <p>Myanmar Movie Recap AI</p>
          </div>
        </div>

        <span className="status">AI STUDIO</span>
      </header>

      <section className="hero">
        <span className="eyebrow">YOUR STORY. YOUR VOICE.</span>
        <h2>Turn Movies Into Stories</h2>
        <p>
          Upload a movie, create a Burmese recap, and export your video.
        </p>
      </section>

      <nav className="tabs">
        <button
          className={activeTab === "recap" ? "tab active" : "tab"}
          onClick={() => setActiveTab("recap")}
        >
          Movie Recap
        </button>
        <button
          className={activeTab === "studio" ? "tab active" : "tab"}
          onClick={() => setActiveTab("studio")}
        >
          Studio
        </button>
      </nav>

      {activeTab === "recap" ? (
        <section className="workspace">
          <div className="section-heading">
            <div>
              <h3>Movie Upload</h3>
              <p>Select the movie video you want to recap.</p>
            </div>
            <span className="step">01</span>
          </div>

          <label className="upload-area">
            <span className="upload-icon">＋</span>
            <strong>Choose Movie Video</strong>
            <span>MP4, MOV, MKV and other supported formats</span>
            <input type="file" accept="video/*" />
          </label>

          <div className="section-heading settings-heading">
            <div>
              <h3>Recap Duration</h3>
              <p>Choose your final narration length.</p>
            </div>
            <span className="step">02</span>
          </div>

          <div className="duration-options">
            {["3 Minutes", "5 Minutes", "10 Minutes"].map((duration) => (
              <button className="duration" key={duration}>
                {duration}
              </button>
            ))}
          </div>

          <div className="voice-card">
            <div>
              <strong>Narration Voice</strong>
              <p>Microsoft Edge TTS · Thiha</p>
            </div>
            <span className="voice-status">my-MM-ThihaNeural</span>
          </div>

          <button className="primary-button" disabled>
            Analyze Movie
          </button>
          <p className="notice">
            AI processing will be available after the backend is connected.
          </p>
        </section>
      ) : (
        <section className="workspace">
          <div className="section-heading">
            <div>
              <h3>Video Studio</h3>
              <p>Customize your recap video after processing.</p>
            </div>
            <span className="step">03</span>
          </div>

          <div className="studio-placeholder">
            <span>✦</span>
            <strong>Creative Studio</strong>
            <p>
              Subtitle, logo, watermark, blur, zoom and video transform
              controls will be connected here.
            </p>
          </div>
        </section>
      )}

      <footer>
        <span>CineVerse</span>
        <span>Myanmar Movie Recap AI</span>
      </footer>
    </main>
  );
          }
