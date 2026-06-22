import { motion } from "framer-motion";

function Hero() {
  return (
    <section
      className="
      min-h-screen
      flex
      items-center
      justify-center
      text-center
      "
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <p className="text-sky-400">
          Disponible pour alternance
        </p>

        <h1
          className="
          text-7xl
          font-black
          mt-4
          "
        >
          Wiame Habachi
        </h1>

        <h2
          className="
          text-3xl
          mt-5
          gradient
          "
        >
          Full Stack Developer
        </h2>

        <p
          className="
          text-slate-400
          max-w-2xl
          mt-8
          mx-auto
          "
        >
          Angular, React, Vue.js,
          Flask, AWS, APIs,
          Data Analysis & AI.
        </p>

        <div className="mt-10 flex gap-4 justify-center">
          <a
            href="#projects"
            className="
            px-6 py-3
            rounded-xl
            bg-sky-500
            "
          >
            Voir mes projets
          </a>

          <a
            href="/cv/Wiame_Habachi_CV.pdf"
            className="
            px-6 py-3
            border
            rounded-xl
            "
          >
            Télécharger CV
          </a>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;