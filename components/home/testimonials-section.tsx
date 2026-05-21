"use client"

import { ReviewCard } from "@/components/review-card"
import { motion } from "framer-motion"

const reviews = [
  {
    name: "Fatima Akter",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
    rating: 5,
    review: "This course completely transformed my career. The instructors explain everything so clearly, and the hands-on projects gave me real confidence to apply for jobs. Highly recommended!",
    date: "2 weeks ago",
    course: "Full Stack Development",
  },
  {
    name: "Rahim Khan",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    rating: 5,
    review: "The project-based learning approach is amazing. Every module ends with a practical project that helps reinforce the concepts. The support team is also incredibly responsive.",
    date: "1 month ago",
    course: "Data Analytics",
  },
  {
    name: "Aisha Begum",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
    rating: 4,
    review: "Great course content and structure. The live classes allow you to ask questions in real-time, which is invaluable for complex topics. The job placement support helped me land my dream role.",
    date: "3 weeks ago",
    course: "Product Management",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
            What Our Students Say
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Hear from our graduates who have successfully transformed their careers
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <ReviewCard {...review} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
