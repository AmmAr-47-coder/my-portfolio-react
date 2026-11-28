import "./navbar.css";
import { useEffect, useRef, useState } from "react";
import { supabase, ADMIN_EMAIL } from "./supabaseClient";

function Navbar({ admin, messages, setMessages }) {
  const formRef = useRef(null);
  const passRef = useRef(null);
  const statusTimer = useRef(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showMessages, setShowMessages] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState({ text: "", color: "red", visible: false });

  useEffect(() => () => clearTimeout(statusTimer.current), []);

  function flash(text, color) {
    clearTimeout(statusTimer.current);
    setStatus({ text, color, visible: true });
    statusTimer.current = setTimeout(
      () => setStatus((s) => ({ ...s, visible: false })),
      2000,
    );
  }

  async function handleLogin(e) {
    e.preventDefault();
    const password = passRef.current.value;
    if (!password || busy) return;
    setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: ADMIN_EMAIL,
      password,
    });
    setBusy(false);
    formRef.current.reset();
    if (error) {
      flash("Wrong", "red");
    } else {
      flash("Done", "green");
      setTimeout(() => setShowLogin(false), 1500);
    }
  }

  function handleLoginClick(e) {
    e.preventDefault();
    if (admin) {
      supabase.auth.signOut();
      setShowLogin(false);
      setShowMessages(false);
    } else {
      setShowLogin((v) => !v);
      passRef.current?.focus();
    }
  }

  async function del(id) {
    const { error } = await supabase.from("contant").delete().eq("id", id);
    if (error) {
      alert("حدث خطأ أثناء الحذف: " + error.message);
      return;
    }
    setMessages((list) => list.filter((m) => m.id !== id));
  }

  const loginLabel = admin ? "Logout" : "Login";

  return (
    <div className="navh">
      <nav>
        <span className="title" data-aos="fade-up">
          My Portfolio
        </span>

        {admin && (
          <>
            <i
              onClick={() => setShowMessages((v) => !v)}
              className="fa-solid fa-message contt"
            >
              <i className="cont">{messages.length}</i>
            </i>

            <div className={`massages ${showMessages ? "masss" : ""}`}>
              {messages.map((m) => (
                <div className="massage" key={m.id}>
                  <i className="fa-solid fa-user"></i>
                  <span>{m.name}</span>
                  <span className="jjj">
                    email : <span>{m.email}</span>
                  </span>
                  <p>{m.massge}</p>
                  <i
                    className="fa-solid fa-trash vvv"
                    onClick={() => del(m.id)}
                  ></i>
                </div>
              ))}
            </div>
          </>
        )}

        <form
          className={`inps ${showLogin && !admin ? "inputno" : ""}`}
          id="inps"
          ref={formRef}
          onSubmit={handleLogin}
        >
          <input
            type="password"
            placeholder="Admin Only"
            required
            ref={passRef}
            id="pas"
            autoComplete="current-password"
            onFocus={() => setMenuOpen(false)}
          />
          <span
            className="mas"
            style={{ color: status.color, opacity: status.visible ? 1 : 0 }}
          >
            {status.text}
          </span>
          <input
            className="btnps"
            type="submit"
            value={busy ? "..." : "login"}
            disabled={busy}
          />
        </form>

        <div className="nt">
          <span id="sfdf1" onClick={handleLoginClick}>
            <a
              href="#"
              style={admin ? { color: "green" } : undefined}
              data-aos="fade-up"
              data-aos-delay="1250"
            >
              {loginLabel}
            </a>
          </span>
          <span id="sfdf2">
            <a href="#avv" data-aos="fade-up" data-aos-delay="1500">
              About me
            </a>
          </span>
          <span id="sfdf3">
            <a href="#skills" data-aos="fade-up" data-aos-delay="1750">
              My Skills
            </a>
          </span>
          <span id="sfdf4">
            <a href="#my" data-aos="fade-up" data-aos-delay="2000">
              My Project
            </a>
          </span>
          <span id="sfdf5">
            <a href="#ggg" data-aos="fade-up" data-aos-delay="2250">
              Contact Me
            </a>
          </span>
        </div>

        <div
          className={`navside ${menuOpen ? "navsidew" : ""}`}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <div>
            <span
              onClick={(e) => {
                e.stopPropagation();
                setMenuOpen(false);
                if (admin) handleLoginClick(e);
                else setShowLogin((v) => !v);
              }}
            >
              <a style={admin ? { color: "green" } : undefined}>{loginLabel}</a>
            </span>
            <span>
              <a href="#avv">About me</a>
            </span>
            <span>
              <a href="#skills">My Skills</a>
            </span>
            <span>
              <a href="#my">My Project</a>
            </span>
            <span>
              <a href="#ggg">Contact Me</a>
            </span>
          </div>
        </div>

        <button
          className="btnnav material-symbols-outlined"
          data-aos="fade-up"
          data-aos-delay="500"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          dehaze
        </button>
      </nav>
    </div>
  );
}

export default Navbar;
