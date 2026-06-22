function Navbar() {
  return (
    <nav
      className="
      fixed
      top-0
      w-full
      z-50
      backdrop-blur-md
      bg-slate-950/70
      "
    >
      <div
        className="
        max-w-7xl
        mx-auto
        px-8
        py-5
        flex
        justify-between
        items-center
      "
      >
        <h2 className="font-bold text-xl">
          Wiame.dev
        </h2>

        <div className="flex gap-8">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;