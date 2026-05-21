"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Calendar, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"

const masterclasses = [
  {
    id: "1",
    title: "Want to Lead in UX? Start Thinking Like a Product Owner",
    course: "UI UX Design Career Track Program",
    image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=400&h=250&fit=crop",
    date: "Wednesday, Aug 6, 9:00 PM",
    isLive: true,
  },
  {
    id: "2",
    title: "From Zero to Deployed: Master MERN Step by Step",
    course: "Full Stack Web Development with JavaScript (MERN)",
    image: "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=400&h=250&fit=crop",
    date: "Wednesday, Aug 6, 9:00 PM",
    isLive: true,
  },
  {
    id: "3",
    title: "Plan Smart, Learn Smarter: Your Guide to Data Science",
    course: "Data Science & Machine Learning with Python",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop",
    date: "Wednesday, Aug 6, 9:00 PM",
    isLive: true,
  },
  {
    id: "4",
    title: "Remote ASP.Net Core Jobs: What Skills You Really Need in 2025",
    course: "Full Stack Web Development with ASP.Net Core",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=250&fit=crop",
    date: "Wednesday, Aug 6, 9:00 PM",
    isLive: true,
  },
]

export function FreeMasterclass() {
  return (
    <section className="bg-secondary py-20 text-secondary-foreground">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <div className="mb-4 flex items-center justify-center gap-2">
            <Badge className="rounded-full bg-destructive px-4 py-1">
              <span className="mr-2 h-2 w-2 animate-pulse rounded-full bg-white inline-block" />
              LIVE
            </Badge>
          </div>
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Free Live Masterclass
          </h2>
          <p className="mx-auto max-w-2xl text-secondary-foreground/70">
            Join our free live sessions to learn from industry experts
          </p>
        </motion.div>

        {/* Masterclass Grid */}
        <div className="grid gap-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {masterclasses.map((mc, index) => (
            <motion.div
              key={mc.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group overflow-hidden rounded-[20px] bg-card text-card-foreground shadow-sm transition-all hover:shadow-lg"
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={mc.image}
                  alt={mc.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {mc.isLive && (
                  <Badge className="absolute left-3 top-3 bg-destructive">
                    <span className="mr-1.5 h-2 w-2 animate-pulse rounded-full bg-white inline-block" />
                    Live
                  </Badge>
                )}
              </div>
              <div className="p-4">
                <p className="mb-1 text-xs text-muted-foreground line-clamp-1">
                  {mc.course}
                </p>
                <h3 className="mb-3 font-semibold line-clamp-2 min-h-[48px]">
                  {mc.title}
                </h3>
                <div className="mb-4 flex items-center gap-1 text-xs text-destructive">
                  <Calendar className="h-3 w-3" />
                  <span>{mc.date}</span>
                </div>
                <Button
                  variant="outline"
                  className="w-full rounded-xl bg-muted/50 hover:bg-primary hover:text-primary-foreground"
                >
                  View Details
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Button
            variant="outline"
            size="lg"
            className="rounded-xl border-secondary-foreground/20 text-secondary-foreground hover:bg-secondary-foreground/10"
            asChild
          >
            <Link href="/masterclass">
              View All Masterclasses
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
