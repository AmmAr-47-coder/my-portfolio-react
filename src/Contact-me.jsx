import { useEffect, useRef, useState } from "react";
import "./Contact-me.css";
import { supabase } from "./supabaseClient";

const COOLDOWN_MS = 30000;
const EMPTY = { name: "", email: "", message: "", website: "" }; // `website` = honeypot

function ContactMe() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [errorText, setErrorText] = useState("");
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const update = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  function showSent() {
    setStatus("sent");
    setForm(EMPTY);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 4000);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (status === "sending") return;

    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();
    if (!name || !email || !message) return;

    // Bots fill the hidden field: pretend success and send nothing
    if (form.website) {
      showSent();
      return;
    }

    // Simple client-side cooldown (real limits must be enforced in Supabase)
    try {
      const last = Number(localStorage.getItem("lastContactAt") || 0);
      if (Date.now() - last < COOLDOWN_MS) {
        setErrorText("Please wait a little before sending another message.");
        setStatus("error");
        return;
      }
    } catch {
      /* storage unavailable: ignore */
    }

    setStatus("sending");
    setErrorText("");
    const { error } = await supabase
      .from("contant")
      .insert([{ name, email, massge: message }]);

    if (error) {
      setErrorText("Something went wrong, please try again.");
      setStatus("error");
      return;
    }
    try {
      localStorage.setItem("lastContactAt", String(Date.now()));
    } catch {
      /* ignore */
    }
    showSent();
  }

  return (
    <div className="ggg" id="ggg" data-aos="zoom-in">
      <h1 className="hy">Contact Me</h1>

      <div className="contact-container">
        <div className={`success-message ${status === "sent" ? "mss" : ""}`}>
          <h1>Sent successfully!</h1>
          <p>Thank you for contacting me, I will respond to you soon.</p>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            required
            maxLength={100}
            value={form.name}
            onChange={update("name")}
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            maxLength={200}
            value={form.email}
            onChange={update("email")}
          />
          <textarea
            name="message"
            rows="5"
            placeholder="Your Message"
            required
            maxLength={2000}
            value={form.message}
            onChange={update("message")}
          ></textarea>
          {/* Honeypot: hidden from people, filled by bots */}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{ position: "absolute", left: "-9999px" }}
            value={form.website}
            onChange={update("website")}
          />
          {status === "error" && (
            <p role="alert" style={{ color: "#ff6b6b" }}>
              {errorText}
            </p>
          )}
          <button type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : "Send"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ContactMe;
