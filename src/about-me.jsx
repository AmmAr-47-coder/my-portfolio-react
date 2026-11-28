import "./about-me.css";
import { useEffect, useRef, useState } from "react";
import { supabase } from "./supabaseClient";

function Aboutme({ imgUrl, aboutText, setAboutText, admin }) {
  const textareaRef = useRef(null);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [saving, setSaving] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    if (editing) textareaRef.current?.focus();
  }, [editing]);

  function startEdit() {
    setDraft(aboutText);
    setEditing(true);
  }

  async function save() {
    if (saving) return;
    setSaving(true);
    const { error } = await supabase
      .from("text")
      .update({ text: draft })
      .eq("id", 1);
    setSaving(false);
    if (error) {
      alert("فشل الحفظ: " + error.message);
      return;
    }
    setAboutText(draft);
    setEditing(false);
  }

  return (
    <div>
      <section className="Aboutme">
        <h1 id="avv">About me</h1>
        <div className="about">
          <div className="img">
            {imgUrl && !imgLoaded && <div className="loading"></div>}
            <img
              src={imgUrl ?? undefined}
              alt="Ammar's profile"
              onLoad={() => setImgLoaded(true)}
            />
          </div>
          <div className="p">
            {admin && (
              <>
                <button
                  className="edit"
                  type="button"
                  style={{ right: editing ? "80px" : 0 }}
                  onClick={startEdit}
                >
                  Edit
                </button>
                <button
                  className="save"
                  type="button"
                  style={editing ? { display: "block" } : undefined}
                  onClick={save}
                  disabled={saving}
                >
                  {saving ? "..." : "Save"}
                </button>
              </>
            )}

            <p className="ppp" style={editing ? { display: "none" } : undefined}>
              {aboutText}
            </p>
            {admin && (
              <textarea
                ref={textareaRef}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                style={editing ? { display: "block" } : undefined}
              ></textarea>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
export default Aboutme;
