import skills from "../data/skills";

function Skills() {
  return (
    <section
      id="skills"
      className="section"
    >
      <h2
        className="
        text-5xl
        font-bold
        mb-12
        "
      >
        Skills
      </h2>

      <div
        className="
        grid
        md:grid-cols-2
        gap-8
        "
      >
        {Object.entries(skills).map(
          ([category, values]) => (
            <div
              key={category}
              className="
              bg-slate-900
              rounded-3xl
              p-8
              "
            >
              <h3
                className="
                text-2xl
                font-bold
                capitalize
                mb-5
                "
              >
                {category}
              </h3>

              <div
                className="
                flex
                flex-wrap
                gap-3
                "
              >
                {values.map((skill) => (
                  <span
                    key={skill}
                    className="
                    px-4
                    py-2
                    bg-slate-800
                    rounded-full
                    "
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )
        )}
      </div>
    </section>
  );
}

export default Skills;