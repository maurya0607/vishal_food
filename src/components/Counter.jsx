import { useEffect, useRef, useState } from 'react'

const stats = [
  { target: 1500, label: 'Happy Clients' },
  { target: 320, label: 'Recipes' },
  { target: 48, label: 'Awards Won' },
  { target: 12, label: 'Years of Service' },
]

function AnimatedCount({ target, started }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!started) return
    const duration = 1800
    const step = target / (duration / 16)
    let current = 0
    const timer = setInterval(() => {
      current = Math.min(current + step, target)
      setCount(Math.round(current))
      if (current >= target) clearInterval(timer)
    }, 16)
    return () => clearInterval(timer)
  }, [started, target])

  return <>{count.toLocaleString()}</>
}

export default function Counter() {
  const sectionRef = useRef(null)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true)
          observer.disconnect()
        }
      },
      { threshold: 0.5 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="counter" className="bg-white py-16" ref={sectionRef}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="counter-card pl-6 reveal visible"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <h2 className="font-display font-black text-4xl text-brand">
                <AnimatedCount target={stat.target} started={started} />+
              </h2>
              <p className="text-dark/50 text-sm font-semibold uppercase tracking-wider mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
