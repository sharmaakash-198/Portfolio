export default function Hero() {
  return (
    <header id="top" className="wrap grid items-center gap-12 py-14 md:grid-cols-[1.3fr_1fr] md:py-24">
      <div>
        <p className="text-xl text-gold">Hi, I&rsquo;m</p>
        <h1 className="text-6xl font-bold leading-none sm:text-8xl">Akash<br />Sharma</h1>
        <p className="mt-6 max-w-xl text-lg text-white/85">
          Software engineer intern in Noida, building toward hardware. From UART frames in Verilog
          to apps you can talk to.
        </p>
        <p className="mt-8 flex flex-wrap gap-3">
          <a href="#journey" className="pill pill-solid">See my journey</a>
          <a href="/resume.pdf" download="Akash_Sharma_Resume.pdf" className="pill">Download resume</a>
        </p>
      </div>
      <div className="chip mx-auto w-full max-w-xs">
        <img src="/akash-photo.jpg" alt="Akash Sharma" width="1024" height="1536" className="h-auto w-full rounded-lg" />
      </div>
    </header>
  )
}
