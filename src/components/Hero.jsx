import Analyser from './Analyser'

export default function Hero() {
  return (
    <section id="top" className="wrap pb-14 pt-8 sm:pb-20 sm:pt-16">
      <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl sm:leading-[1.05]">
        Software that reaches down to the hardware.
      </h1>
      <p className="mt-5 max-w-2xl text-lg text-ink/80">
        I&rsquo;m a software engineer intern at Arrise Solutions in Noida, building toward a role that
        spans hardware and software. The line below shows how a UART transmitter sends what you type.
      </p>
      <div className="mt-8">
        <Analyser initial="Akash" />
      </div>
    </section>
  )
}
