function WiAcademy() {
  return (
    <main
      className="
      min-h-screen
      bg-slate-950
      text-white
      p-10
      "
    >
      <div className="max-w-5xl mx-auto">

        <h1
          className="
          text-6xl
          font-black
          "
        >
          WiAcademy
        </h1>

        <p
          className="
          text-sky-400
          mt-3
          "
        >
          Angular 17 • TypeScript • Bootstrap
        </p>

        <div
          className="
          mt-10
          rounded-3xl
          overflow-hidden
          "
        >
          <img
            src="/projects/wiacademy.png"
            alt=""
          />
        </div>

        <section className="mt-14">

          <h2 className="text-3xl font-bold">
            Overview
          </h2>

          <p
            className="
            mt-4
            text-slate-400
            leading-8
            "
          >
            Educational platform
            allowing students to browse
            categories, courses,
            YouTube playlists and
            external documentation.
          </p>

        </section>

        <section className="mt-14">

          <h2 className="text-3xl font-bold">
            Features
          </h2>

          <ul
            className="
            mt-5
            space-y-3
            text-slate-400
            "
          >
            <li>Course categories</li>

            <li>Course details</li>

            <li>YouTube integration</li>

            <li>Documentation links</li>

            <li>Responsive UI</li>
          </ul>

        </section>

      </div>
    </main>
  );
}

export default WiAcademy;