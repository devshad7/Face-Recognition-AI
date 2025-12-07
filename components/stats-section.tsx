"use client"

import { useEffect, useRef, useState } from "react"
import { TrendingUp, Users, Zap, Shield } from "lucide-react"

const stats = [
  { label: "API Calls Daily", value: 50000000, suffix: "+", icon: Zap, color: "text-blue-500" },
  { label: "Active Users", value: 100000, suffix: "+", icon: Users, color: "text-green-500" },
  { label: "Accuracy Rate", value: 99.8, suffix: "%", icon: Shield, color: "text-purple-500" },
  { label: "Uptime", value: 99.99, suffix: "%", icon: TrendingUp, color: "text-orange-500" },
]

function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    const duration = 2000
    const steps = 60
    const increment = value / steps
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [isVisible, value])

  return (
    <div ref={ref} className="text-4xl md:text-5xl font-bold text-foreground">
      {value >= 1000000
        ? (count / 1000000).toFixed(0) + "M"
        : value >= 1000
          ? (count / 1000).toFixed(0) + "K"
          : count.toFixed(value % 1 !== 0 ? 2 : 0)}
      {suffix}
    </div>
  )
}

export function StatsSection() {
  return (
    <section className="w-full bg-muted/30 py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group cursor-pointer">
              <div className="flex justify-center mb-4">
                <div className="h-12 w-12 rounded-xl bg-background border border-border flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              <div className="text-sm text-muted-foreground mt-2">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
