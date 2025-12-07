"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

const plans = {
  monthly: [
    {
      name: "Starter",
      price: "$0",
      period: "/month",
      description: "Perfect for side projects and learning.",
      features: ["1,000 verifications/mo", "Basic liveness detection", "Community support", "1 project"],
      cta: "Get Started",
      variant: "outline" as const,
    },
    {
      name: "Pro",
      price: "$99",
      period: "/month",
      description: "For growing startups and businesses.",
      features: [
        "50,000 verifications/mo",
        "Advanced liveness detection",
        "Email support",
        "Unlimited projects",
        "Team management",
      ],
      cta: "Start Free Trial",
      variant: "default" as const,
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "For large scale applications and high security.",
      features: [
        "Unlimited verifications",
        "Dedicated infrastructure",
        "24/7 priority support",
        "SLA guarantees",
        "Custom contracts",
      ],
      cta: "Contact Sales",
      variant: "outline" as const,
    },
  ],
  annual: [
    {
      name: "Starter",
      price: "$0",
      period: "/month",
      description: "Perfect for side projects and learning.",
      features: ["1,000 verifications/mo", "Basic liveness detection", "Community support", "1 project"],
      cta: "Get Started",
      variant: "outline" as const,
    },
    {
      name: "Pro",
      price: "$79",
      period: "/month",
      description: "For growing startups and businesses. Save 20%!",
      features: [
        "50,000 verifications/mo",
        "Advanced liveness detection",
        "Email support",
        "Unlimited projects",
        "Team management",
      ],
      cta: "Start Free Trial",
      variant: "default" as const,
      popular: true,
      savings: "Save $240/year",
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "For large scale applications and high security.",
      features: [
        "Unlimited verifications",
        "Dedicated infrastructure",
        "24/7 priority support",
        "SLA guarantees",
        "Custom contracts",
      ],
      cta: "Contact Sales",
      variant: "outline" as const,
    },
  ],
}

export function PricingToggle() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly")
  const currentPlans = plans[billingCycle]

  return (
    <div className="w-full">
      <div className="flex items-center justify-center gap-3 mb-12">
        <button
          onClick={() => setBillingCycle("monthly")}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            billingCycle === "monthly"
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Monthly
        </button>
        <button
          onClick={() => setBillingCycle("annual")}
          className={`px-4 py-2 rounded-lg font-medium transition-all relative ${
            billingCycle === "annual"
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Annual
          <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">
            -20%
          </span>
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {currentPlans.map((plan, index) => (
          <div
            key={index}
            className={`rounded-3xl border p-8 flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
              plan.popular
                ? "border-primary bg-primary text-primary-foreground relative overflow-hidden scale-105"
                : "border-border bg-card"
            }`}
          >
            {plan.popular && (
              <div className="absolute top-0 right-0 bg-background text-foreground text-xs font-bold px-3 py-1 rounded-bl-xl border-l border-b border-border">
                POPULAR
              </div>
            )}
            {plan.savings && (
              <div className="absolute top-10 right-0 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-l-xl">
                {plan.savings}
              </div>
            )}
            <div className="mb-8">
              <h3 className={`text-lg font-medium mb-2 ${plan.popular ? "opacity-90" : "text-muted-foreground"}`}>
                {plan.name}
              </h3>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className={plan.popular ? "opacity-75" : "text-muted-foreground"}>{plan.period}</span>
              </div>
              <p className={`text-sm mt-4 ${plan.popular ? "opacity-90" : "text-muted-foreground"}`}>
                {plan.description}
              </p>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-center text-sm">
                  <Check className={`h-4 w-4 mr-3 ${plan.popular ? "text-current" : "text-primary"}`} />
                  {feature}
                </li>
              ))}
            </ul>
            <Button
              variant={plan.popular ? "secondary" : plan.variant}
              className={`w-full ${!plan.popular && "border-border hover:bg-muted hover:text-foreground bg-transparent"}`}
            >
              {plan.cta}
            </Button>
          </div>
        ))}
      </div>
    </div>
  )
}
