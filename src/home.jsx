import "./home.css";
import { useEffect, useRef, useState } from "react";
import { supabase } from "./supabaseClient";
import { safeFileName } from "./utils";
import Typewriter from "./Typewriter";

const LEARNED = ["HTML", "CSS", "JavaScript", "React.js", "Git"];

function Home({ imgUrl, setImgUrl, admin }) {
  const formRef = useRef(null);
  const [file, setFile] = useState(null); // the newly chosen (not yet saved) image
  const [preview, setPreview] = useState(null);
  const [saving, setSaving] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  // Create / release the local preview URL
  useEffect(() => {
    if (!file) {
      setPreview(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  function cancel() {
    setFile(null);
    formRef.current?.reset();
  }

  async function saveImg() {
    if (!file || saving) return;
    setSaving(true);
    try {
      const filePath = `public/${Date.now()}_${safeFileName(file.name)}`;
      const { error: uploadError } = await supabase.storage
        .from("imgpro")
        .upload(filePath, file);
      if (uploadError) throw uploadError;

      const publicUrl = supabase.storage.from("imgpro").getPublicUrl(filePath)
        .data.publicUrl;

      const { error: insertError } = await supabase
        .from("imgpro")
        .insert([{ url: publicUrl }]);
      if (insertError) throw insertError;

      setImgUrl(publicUrl);
      cancel();
      alert("تم حفظ الصورة بنجاح!");
    } catch (err) {
      console.error(err);
      alert("فشل رفع الصورة!");
    } finally {
      setSaving(false);
    }
  }

  const shownSrc = preview ?? imgUrl ?? undefined;

  return (
    <div>
      <div className="home" id="dd">
        <div className="img fade-left" data-aos="fade-left">
          {shownSrc && !imgLoaded && (
            <div className="loading"></div>
          )}
          <img
            src={shownSrc}
            alt="Ammar's profile"
            onLoad={() => setImgLoaded(true)}
          />
          <div className="btnnn" style={file ? { display: "flex" } : undefined}>
            <button id="btmm" type="button" onClick={saveImg} disabled={saving}>
              {saving ? "saving..." : "save image"}
            </button>
            <button id="btmn" type="button" onClick={cancel} disabled={saving}>
              cancel
            </button>
          </div>
          {admin && (
            <form ref={formRef}>
              <input
                type="file"
                accept="image/*"
                id="imgch"
                onChange={(e) => setFile(e.target.files[0] ?? null)}
              />
            </form>
          )}
        </div>
        <div className="pro">
          <h1 id="ffdf" data-aos="fade-right" data-aos-delay="250">
            Hello my friend!
          </h1>
          <p id="ffdf2" data-aos="fade-right" data-aos-delay="500">
            My name is Ammar
          </p>
          <p id="ffdf3" data-aos="fade-right" data-aos-delay="750">
            I'm Front-end Developer
          </p>
          <div
            id="ffdf4"
            className="w"
            data-aos="fade-right"
            data-aos-delay="1000"
          >
            <p>I learned</p>
            <div className="h">
              <a
                href="#"
                className="typewrite"
                onClick={(e) => e.preventDefault()}
              >
                <Typewriter words={LEARNED} period={2000} />
              </a>
            </div>
          </div>
          <div className="text1" data-aos="fade-right" data-aos-delay="1250">
            <div className="text2">
              <div className="text3">
                <a
                  href="https://www.facebook.com/ammar.shabaan.104"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  <i className="fab fa-facebook-f"></i>
                </a>
              </div>
              <span>Facebook</span>
            </div>
            <div className="text2">
              <div className="text3">
                <a
                  href="https://github.com/AmmAr-47-coder"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <i className="fab fa-github"></i>
                </a>
              </div>
              <span>Github</span>
            </div>
            <div className="text2">
              <div className="text3">
                <a
                  href="https://t.me/AmmAr_9_11"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Telegram"
                >
                  <i className="fab fa-telegram"></i>
                </a>
              </div>
              <span>Telegram</span>
            </div>
            <div className="text2">
              <div className="text3">
                <a
                  href="https://wa.me/201018441798"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                >
                  <i className="fab fa-whatsapp"></i>
                </a>
              </div>
              <span>Whatsapp</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Home;
