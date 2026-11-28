import { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { supabase, ADMIN_EMAIL } from "./supabaseClient";
import Navbar from "./navbar";
import "./index.css";
import Home from "./home";
import Backgrond from "./backgrond";
import Aboutme from "./about-me";
import Loading from "./loading";
import MySkills from "./mySkills";
import MyProject from "./myproject";
import ContactMe from "./Contact-me";
import Footer from "./footer";

const MIN_LOADING_MS = 1200;

function App() {
  const [loading, setLoading] = useState(true);
  const [imgUrl, setImgUrl] = useState(null);
  const [aboutText, setAboutText] = useState("");
  const [messages, setMessages] = useState([]);
  const [session, setSession] = useState(null);

  // Admin = signed in with Supabase Auth as the admin account.
  // (This only controls the UI; the real protection is RLS on the database.)
  const admin = session?.user?.email === ADMIN_EMAIL;

  // Auth session
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_event, s) =>
      setSession(s),
    );
    return () => data.subscription.unsubscribe();
  }, []);

  // Public content (profile image + about text). The loader shows until it is ready.
  useEffect(() => {
    async function load() {
      const minDelay = new Promise((r) => setTimeout(r, MIN_LOADING_MS));
      const [img, txt] = await Promise.all([
        supabase
          .from("imgpro")
          .select("url")
          .order("id", { ascending: false })
          .limit(1)
          .maybeSingle(),
        supabase.from("text").select("text").eq("id", 1).maybeSingle(),
        minDelay,
      ]);
      setImgUrl(img.data?.url ?? null);
      setAboutText(txt.data?.text ?? "");
      setLoading(false);
    }
    load();
  }, []);

  // Contact messages are loaded ONLY for the admin
  useEffect(() => {
    if (!admin) {
      setMessages([]);
      return;
    }
    supabase
      .from("contant")
      .select("id, name, email, massge")
      .order("id", { ascending: false })
      .then(({ data, error }) => {
        if (!error) setMessages(data ?? []);
      });
  }, [admin]);

  // Start scroll animations once the real content is on screen
  useEffect(() => {
    if (!loading) AOS.init({ duration: 1000, once: true });
  }, [loading]);

  return (
    <div>
      <Backgrond />
      {loading ? (
        <Loading />
      ) : (
        <>
          <Home imgUrl={imgUrl} setImgUrl={setImgUrl} admin={admin} />
          <Aboutme
            imgUrl={imgUrl}
            aboutText={aboutText}
            setAboutText={setAboutText}
            admin={admin}
          />
          <MySkills />
          <MyProject admin={admin} />
          <ContactMe />
          <Footer />
          <Navbar admin={admin} messages={messages} setMessages={setMessages} />
        </>
      )}
    </div>
  );
}

export default App;
