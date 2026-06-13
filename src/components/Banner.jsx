import useReveal from '../hooks/useReveal'

export default function Banner() {
  const ref = useReveal()

  return (
    <section className="bg-brand py-16 px-6">
      <div
        ref={ref}
        className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left reveal"
      >
        <h2 className="font-display font-bold text-3xl md:text-4xl text-white max-w-lg leading-snug">
          Backed fresh daily by bakers with passion.
        </h2>
        <button className="btn-outline border-white text-white hover:bg-white hover:text-brand flex-shrink-0 text-base px-8 py-3">
          Learn More
        </button>
      </div>
    </section>
  )
}
