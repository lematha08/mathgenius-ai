import {
  Bot,
  Calculator,
  Infinity as InfinityIcon,
  LineChart,
  FileText,
  BookOpen,
} from "lucide-react";

import type {
  NavLink,
  Feature,
  Step,
  PricingTier,
  Testimonial,
  FAQItem,
  FooterLinkGroup,
} from "@/types";

export const navLinks: NavLink[] = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Subjects", href: "#subjects" },
  { label: "Pricing", href: "#pricing" },
  { label: "Why Nova", href: "#why-nova" },
  { label: "FAQ", href: "#faq" },
];

export const features: Feature[] = [
  {
    icon: Bot,
    title: "AI Tutor",
    description:
      "Ask any Cambridge Maths question and get a patient, step-by-step explanation in seconds, day or night.",
  },
  {
    icon: Calculator,
    title: "Homework Solver",
    description:
      "Snap a photo of a tricky problem and watch the AI break it down line by line, not just the final answer.",
  },
  {
    icon: InfinityIcon,
    title: "Unlimited Practice",
    description:
      "Generate fresh practice questions on any topic, at any difficulty, as many times as you need to feel confident.",
  },
  {
    icon: LineChart,
    title: "Progress Tracking",
    description:
      "See exactly which topics are improving and which need more attention, with a clear mastery score for each.",
  },
  {
    icon: FileText,
    title: "Parent Reports",
    description:
      "Weekly summaries land in your inbox automatically, so you always know how your child is really doing.",
  },
  {
    icon: BookOpen,
    title: "Cambridge Curriculum",
    description:
      "Every question and explanation is mapped directly to the Cambridge syllabus for Years 7 to 11.",
  },
];

export const steps: Step[] = [
  {
    number: "01",
    title: "Pick a topic",
    description:
      "Choose a Cambridge Maths topic, from algebra to trigonometry, or let the AI recommend where to focus next.",
  },
  {
    number: "02",
    title: "Learn step-by-step",
    description:
      "Work through a worked example with the AI tutor, asking questions at any point along the way.",
  },
  {
    number: "03",
    title: "Practise and improve",
    description:
      "Try unlimited practice questions matched to your level, with instant, detailed feedback on every answer.",
  },
];

export const pricingTiers: PricingTier[] = [
  {
    name: "Free",
    price: "RM0",
    period: "forever",
    description: "A good starting point to try the AI tutor.",
    features: [
      "5 AI tutor questions per day",
      "Limited practice questions",
      "Basic progress tracking",
      "Access to 1 subject topic",
    ],
    cta: "Start for Free",
  },
  {
    name: "Student Pro",
    price: "RM29",
    period: "/month",
    description: "For students who want to move faster with confidence.",
    features: [
      "Unlimited AI tutor questions",
      "Unlimited practice questions",
      "Full progress tracking",
      "All Cambridge Maths topics",
      "Homework solver with photo upload",
    ],
    cta: "Start Learning",
    highlighted: true,
  },
  {
    name: "Premium",
    price: "RM59",
    period: "/month",
    description: "Everything in Pro, plus support built for families.",
    features: [
      "Everything in Student Pro",
      "Weekly parent reports",
      "Priority AI response speed",
      "Multi-child accounts",
      "Exam-focused revision plans",
    ],
    cta: "Go Premium",
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Aisyah Rahman",
    role: "Year 10 Student",
    grade: "IGCSE Maths",
    initials: "AR",
    quote:
      "I used to dread quadratic equations. MathGenius AI explained them slower than my textbook ever did, and I finally got a B to an A in one term.",
  },
  {
    name: "Marcus Tan",
    role: "Year 8 Student",
    grade: "Cambridge Lower Secondary",
    initials: "MT",
    quote:
      "The homework solver actually shows me every step instead of just the answer. My parents like that I'm learning, not copying.",
  },
  {
    name: "Priya Nair",
    role: "Parent of a Year 9 Student",
    grade: "Cambridge Checkpoint",
    initials: "PN",
    quote:
      "The weekly reports tell me exactly what my daughter is struggling with. I don't need to guess anymore, and neither does her tutor.",
  },
];

export const faqItems: FAQItem[] = [
  {
    question: "Is MathGenius AI aligned with the Cambridge curriculum?",
    answer:
      "Yes. Every topic, question, and explanation is mapped directly to the Cambridge Lower Secondary, Checkpoint, and IGCSE Maths syllabus for Years 7 to 11.",
  },
  {
    question: "Can I cancel my subscription at any time?",
    answer:
      "Yes. Student Pro and Premium are billed monthly with no lock-in contract. You can cancel from your account settings at any time and keep access until the end of your billing period.",
  },
  {
    question: "How is this different from just watching video tutorials?",
    answer:
      "Videos are one-size-fits-all. Our AI tutor responds to your specific question, at your pace, and adjusts its explanation if you're still stuck, the way a real tutor would.",
  },
  {
    question: "Does the free plan actually let me try the AI tutor?",
    answer:
      "Yes. The Free plan includes 5 AI tutor questions every day on one topic of your choice, so you can experience how the step-by-step explanations work before upgrading.",
  },
  {
    question: "Is my child's data kept private?",
    answer:
      "Yes. We never sell student data, and parent reports are only visible to the account holder. You can request full data deletion at any time from account settings.",
  },
];

export const footerLinks: FooterLinkGroup[] = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "Pricing", href: "#pricing" },
      { label: "How it works", href: "#how-it-works" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Help Centre", href: "#" },
      { label: "Cambridge Syllabus Guide", href: "#" },
      { label: "Blog", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
    ],
  },
];
