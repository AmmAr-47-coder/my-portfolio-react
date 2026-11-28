import "./mySkills.css";

const base = import.meta.env.BASE_URL;

function MySkills() {
  return (
    <div>
      <section className="myskills" id="skills">
        <h1>My Skills</h1>
        <div className="card bg-transparent">
          <div className="cube">
            <div className="front imgmy">
              <img src={`${base}html.png`} alt="HTML" />
            </div>
            <div className="back imgmy">
              <img src={`${base}css.png`} alt="CSS" />
            </div>
            <div className="right imgmy">
              <img src={`${base}js.png`} alt="JavaScript" />
            </div>
            <div className="left imgmy">
              <img src={`${base}react.png`} alt="React" />
            </div>
            <div className="top imgmy">
              <img src={`${base}git.png`} alt="Git" />
            </div>
            <div className="bottom imgmy">
              <img src={`${base}github.png`} alt="GitHub" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
export default MySkills;
