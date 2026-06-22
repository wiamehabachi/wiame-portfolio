import projects from "../data/projects";

import { motion } from "framer-motion";

import { Link } from "react-router-dom";

function Projects() {
  return (
    <section
      id="projects"
      className="section"
    >
      <h2
        className="
        text-5xl
        font-black
        mb-16
        "
      >
        Featured Projects
      </h2>

      <div
        className="
        grid
        lg:grid-cols-2
        gap-10
        "
      >
        {projects.map((project) => (
          <motion.div
            key={project.id}
            whileHover={{
              y: -10
            }}
            transition={{
              duration: 0.3
            }}
            className="
            bg-slate-900
            rounded-3xl
            overflow-hidden
            border
            border-slate-800
            "
          >
            <img
              src={project.image}
              alt={project.title}
              className="
              w-full
              h-64
              object-cover
              "
            />

            <div className="p-8">
              <h3
                className="
                text-3xl
                font-bold
                "
              >
                {project.title}
              </h3>

              <p
                className="
                mt-4
                text-slate-400
                leading-7
                "
              >
                {project.description}
              </p>

              <div
                className="
                flex
                flex-wrap
                gap-3
                mt-6
                "
              >
                {project.technologies.map(
                  (tech) => (
                    <span
                      key={tech}
                      className="
                      px-4
                      py-2
                      rounded-full
                      bg-slate-800
                      text-sm
                      "
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>

              <div
                className="
                mt-8
                flex
                gap-4
                "
              >
                <Link
                  to={project.route}
                  className="
                  bg-sky-500
                  px-5
                  py-3
                  rounded-xl
                  "
                >
                  View Project
                </Link>

                <a
                  href={project.github}
                  target="_blank"
                  className="
                  border
                  border-slate-700
                  px-5
                  py-3
                  rounded-xl
                  "
                >
                  GitHub
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;