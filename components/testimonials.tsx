"use client"

import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Quote, Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CTO at SecureAuth",
    avatar: "/professional-woman-diverse.png",
    content:
      "FaceID.ai reduced our authentication overhead by 85%. The API is incredibly easy to integrate and the accuracy is unmatched.",
    rating: 5,
  },
  {
    name: "Marcus Johnson",
    role: "Head of Product at FinTech Co",
    avatar: "/professional-man.jpg",
    content:
      "We switched from our previous solution and saw a 3x improvement in user satisfaction. The liveness detection is game-changing.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    role: "Security Lead at HealthTech",
    avatar: "/professional-indian-woman.png",
    content:
      "The compliance certifications and enterprise-grade security gave us the confidence to deploy globally. Best decision we made.",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="w-full max-w-6xl px-4 py-20">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground mb-4">Trusted by thousands</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          From startups to enterprises, teams around the world rely on FaceID.ai for secure identity verification.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((testimonial, index) => (
          <Card
            key={index}
            className="p-6 bg-card border-border hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
          >
            <div className="flex items-start gap-1 mb-4">
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-primary text-primary" />
              ))}
            </div>
            <Quote className="h-8 w-8 text-muted-foreground/30 mb-3 group-hover:text-primary/50 transition-colors" />
            <p className="text-foreground mb-6 leading-relaxed">{testimonial.content}</p>
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10 border-2 border-border group-hover:border-primary/50 transition-colors">
                <AvatarImage src={testimonial.avatar || "/placeholder.svg"} alt={testimonial.name} />
                <AvatarFallback>
                  {testimonial.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="font-semibold text-sm text-foreground">{testimonial.name}</div>
                <div className="text-xs text-muted-foreground">{testimonial.role}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}
