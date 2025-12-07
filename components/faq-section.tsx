"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "How accurate is the face recognition?",
    answer:
      "Our face recognition system achieves 99.8% accuracy across diverse demographics and lighting conditions. We continuously train our models on millions of images to maintain industry-leading precision.",
  },
  {
    question: "Is my data secure and private?",
    answer:
      "Absolutely. All biometric data is encrypted end-to-end and processed in compliance with GDPR, CCPA, and SOC2 Type II standards. We never store raw images, only encrypted embeddings that cannot be reverse-engineered.",
  },
  {
    question: "What is liveness detection?",
    answer:
      "Liveness detection prevents spoofing attacks using photos, videos, or masks. Our advanced 3D depth analysis and challenge-response system ensures the person being verified is physically present and not a fake representation.",
  },
  {
    question: "How long does integration take?",
    answer:
      "Most teams integrate our API in under an hour. We provide SDKs for React, Python, iOS, and Android, along with comprehensive documentation and sample code to get you started quickly.",
  },
  {
    question: "Do you offer a free trial?",
    answer:
      "Yes! Our Starter plan includes 1,000 free verifications per month with no credit card required. You can upgrade anytime as your needs grow.",
  },
  {
    question: "What kind of support do you provide?",
    answer:
      "We offer email support for all paid plans, with priority 24/7 support for Enterprise customers. Our documentation includes guides, tutorials, and API references to help you troubleshoot common issues.",
  },
]

export function FAQSection() {
  return (
    <section className="w-full max-w-4xl px-4 py-20">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground mb-4">Frequently asked questions</h2>
        <p className="text-muted-foreground">Everything you need to know about FaceID.ai</p>
      </div>

      <Accordion type="single" collapsible className="space-y-4">
        {faqs.map((faq, index) => (
          <AccordionItem
            key={index}
            value={`item-${index}`}
            className="border border-border rounded-lg px-6 bg-card hover:bg-muted/50 transition-colors"
          >
            <AccordionTrigger className="text-left hover:no-underline py-5">
              <span className="font-semibold text-foreground">{faq.question}</span>
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">{faq.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}
