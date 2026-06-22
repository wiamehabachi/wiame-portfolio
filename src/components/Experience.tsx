import experience from "../data/experience";

function Experience() {
  return (
    <section
      id="experience"
      className="section"
    >
      <h2
        className="
        text-5xl
        font-bold
        mb-12
        "
      >
        Experience
      </h2>

      <div className="space-y-8">
        {experience.map((job) => (
          <div
            key={job.company}
            className="
            bg-slate-900
            rounded-3xl
            p-8
            "
          >
            <div
              className="
              flex
              justify-between
              "
            >
              <div>
                <h3
                  className="
                  text-2xl
                  font-bold
                  "
                >
                  {job.role}
                </h3>

                <p
                  className="
                  text-sky-400
                  "
                >
                  {job.company}
                </p>
              </div>

              <span>
                {job.year}
              </span>
            </div>

            <p
              className="
              mt-5
              text-slate-400
              "
            >
              {job.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;