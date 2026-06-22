function About() {
  return (
    <section
      id="about"
      className="section"
    >
      <h2
        className="
        text-5xl
        font-bold
        mb-10
        "
      >
        About Me
      </h2>

      <div
        className="
        grid
        md:grid-cols-2
        gap-12
        items-center
        "
      >
        <div>
          <p
            className="
            text-slate-300
            text-lg
            leading-8
            "
          >
            I am a Computer Science student
            passionate about building modern
            web applications and solving
            real-world problems through
            technology.

            During my internships, I worked on
            Angular, Flask, Vue.js, AWS,
            Amazon APIs and data-driven
            applications.

            I enjoy learning new technologies,
            improving my technical skills and
            contributing to impactful projects.
          </p>
        </div>

        <div
          className="
          bg-slate-900
          rounded-3xl
          p-8
          "
        >
          <div className="mb-6">
            <h3 className="font-bold">
              Location
            </h3>

            <p className="text-slate-400">
              France / Morocco
            </p>
          </div>

          <div className="mb-6">
            <h3 className="font-bold">
              Languages
            </h3>

            <p className="text-slate-400">
              Arabic, French, English
            </p>
          </div>

          <div>
            <h3 className="font-bold">
              Interests
            </h3>

            <p className="text-slate-400">
              Full Stack • AI • DevOps • Cloud
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;