function Contact() {
  return (
    <section
      id="contact"
      className="section text-center"
    >
      <h2
        className="
        text-5xl
        font-bold
        "
      >
        Contact
      </h2>

      <p
        className="
        mt-6
        text-slate-400
        "
      >
        Interested in working together?
      </p>

      <div
        className="
        mt-10
        flex
        justify-center
        gap-4
        flex-wrap
        "
      >
        <a
          href="mailto:uiamehb@gmail.com"
          className="
          bg-sky-500
          px-6
          py-3
          rounded-xl
          "
        >
          Email
        </a>

        <a
          href="https://github.com/Wiame4"
          target="_blank"
          className="
          border
          px-6
          py-3
          rounded-xl
          "
        >
          GitHub
        </a>

        <a
          href="https://linkedin.com"
          target="_blank"
          className="
          border
          px-6
          py-3
          rounded-xl
          "
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
}

export default Contact;