import { useEffect, useRef, useState } from "react";
import "./myproject.css";
import { supabase } from "./supabaseClient";
import { safeFileName, safeUrl } from "./utils";

function MyProject({ admin }) {
  const formRef = useRef(null);
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [file, setFile] = useState(null);
  const [liveUrl, setLiveUrl] = useState("");
  const [gitUrl, setGitUrl] = useState("");
  const [saving, setSaving] = useState(false);
  const [loaded, setLoaded] = useState({}); // image id -> true once loaded

  useEffect(() => {
    supabase
      .from("posts")
      .select("id, title, image_url, urlgit")
      .order("id", { ascending: false })
      .then(({ data, error }) => {
        if (error) setError(error);
        else setProjects(data ?? []);
      });
  }, []);

  async function create(e) {
    e.preventDefault();
    if (saving) return;
    if (!file || !safeUrl(liveUrl) || !safeUrl(gitUrl)) {
      alert("رجاءً ارفع صورة واكتب رابطين صحيحين يبدآن بـ http أو https");
      return;
    }
    setSaving(true);
    try {
      const filePath = `public/${Date.now()}_${safeFileName(file.name)}`;
      const { error: uploadError } = await supabase.storage
        .from("img")
        .upload(filePath, file);
      if (uploadError) throw uploadError;

      const imageUrl = supabase.storage.from("img").getPublicUrl(filePath)
        .data.publicUrl;

      // `title` column stores the live-demo URL (kept for compatibility with the existing table)
      const { data, error: insertError } = await supabase
        .from("posts")
        .insert([{ title: liveUrl, image_url: imageUrl, urlgit: gitUrl }])
        .select("id, title, image_url, urlgit")
        .single();
      if (insertError) throw insertError;

      setProjects((list) => [data, ...list]);
      formRef.current.reset();
      setFile(null);
      setLiveUrl("");
      setGitUrl("");
      setShowForm(false);
    } catch (err) {
      console.error(err);
      alert("فشل حفظ المشروع!");
    } finally {
      setSaving(false);
    }
  }

  async function del(id) {
    if (!window.confirm("حذف هذا المشروع؟")) return;
    const { error } = await supabase.from("posts").delete().eq("id", id);
    if (error) {
      alert("حدث خطأ أثناء الحذف: " + error.message);
      return;
    }
    setProjects((list) => list.filter((p) => p.id !== id));
  }

  return (
    <div>
      <section className="myproject" id="my">
        <h1>
          my project
          {admin && (
            <button type="button" onClick={() => setShowForm((v) => !v)}>
              +
            </button>
          )}
        </h1>

        {admin && (
          <div className="a">
            <form
              className={`form ${showForm ? "formd" : ""}`}
              ref={formRef}
              onSubmit={create}
            >
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setFile(e.target.files[0] ?? null)}
              />
              <input
                type="url"
                required
                className="passs"
                placeholder="URL"
                value={liveUrl}
                onChange={(e) => setLiveUrl(e.target.value)}
              />
              <input
                type="url"
                required
                className="passs"
                placeholder="URL Github"
                value={gitUrl}
                onChange={(e) => setGitUrl(e.target.value)}
              />
              <input
                className="bttt"
                type="submit"
                value={saving ? "..." : "Create"}
                disabled={saving}
              />
            </form>
          </div>
        )}

        <div className="myprojcat">
          <div className="proo">
            {error && <p>Error: {error.message}</p>}
            {projects.map((p) => (
              <div className="proj" key={p.id} data-aos="zoom-in">
                {admin && (
                  <button className="del" type="button" onClick={() => del(p.id)}>
                    Delete
                  </button>
                )}
                <div className="imgp">
                  <div
                    className="loading"
                    style={{ opacity: loaded[p.id] ? 0 : 1 }}
                  ></div>
                  <img
                    src={p.image_url}
                    alt={`Screenshot of ${p.title}`}
                    onLoad={() => setLoaded((l) => ({ ...l, [p.id]: true }))}
                  />
                </div>
                <div className="btp">
                  <a href={safeUrl(p.title)} target="_blank" rel="noopener noreferrer">
                    live
                  </a>
                  <a href={safeUrl(p.urlgit)} target="_blank" rel="noopener noreferrer">
                    github
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default MyProject;
