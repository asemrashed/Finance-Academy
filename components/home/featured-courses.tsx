"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, Code, Briefcase, TrendingUp, Database, Palette } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CourseCard } from "@/components/course-card"
import { motion } from "framer-motion"

const categories = [
  { id: "web", label: "Web & App Development", icon: Code, count: 14 },
  { id: "product", label: "Product Management", icon: Briefcase, count: 10 },
  { id: "business", label: "Business & Marketing", icon: TrendingUp, count: 12 },
  { id: "data", label: "Data Engineering", icon: Database, count: 8 },
  { id: "creative", label: "Creatives", icon: Palette, count: 15 },
]

const courses = [
  {
    id: "1",
    title: "Full Stack Web Development with Python, Django & React",
    image: "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=400&h=250&fit=crop",
    batch: "Batch 7",
    seatsLeft: 36,
    daysLeft: 20,
    category: "Web & App Development",
    isLive: true,
  },
  {
    id: "2",
    title: "App Development with Flutter & AI Integration",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=250&fit=crop",
    batch: "Batch 13",
    seatsLeft: 5,
    daysLeft: 6,
    category: "Web & App Development",
    isLive: true,
  },
  {
    id: "3",
    title: "Full Stack Web Development with ASP.Net Core",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=250&fit=crop",
    batch: "Batch 8",
    seatsLeft: 39,
    daysLeft: 10,
    category: "Web & App Development",
    isLive: true,
  },
  {
    id: "4",
    title: "Full Stack Web Development with PHP, Laravel & Vue.js",
    image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=250&fit=crop",
    batch: "Batch 10",
    seatsLeft: 36,
    daysLeft: 11,
    category: "Web & App Development",
    isLive: true,
  },
  {
    id: "5",
    title: "Data Analytics & Business Intelligence Masterclass",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop",
    batch: "Batch 5",
    seatsLeft: 22,
    daysLeft: 15,
    category: "Data Engineering",
    isLive: true,
  },
  {
    id: "6",
    title: "Product Management: From Zero to Product Leader",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop",
    batch: "Batch 4",
    seatsLeft: 18,
    daysLeft: 8,
    category: "Product Management",
    isLive: true,
  },
  {
    id: "7",
    title: "Digital Marketing & Growth Hacking Bootcamp",
    image: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=400&h=250&fit=crop",
    batch: "Batch 6",
    seatsLeft: 28,
    daysLeft: 12,
    category: "Business & Marketing",
    isLive: true,
  },
  {
    id: "8",
    title: "UI/UX Design Career Track Program",
    image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=400&h=250&fit=crop",
    batch: "Batch 9",
    seatsLeft: 15,
    daysLeft: 5,
    category: "Creatives",
    isLive: true,
  },
]

export function FeaturedCourses() {
  const [activeCategory, setActiveCategory] = useState("web")

  return (
    <section className="py-20">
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
            <span className="h-3 w-3 animate-pulse rounded-full bg-destructive" />
            <span className="text-sm font-semibold uppercase tracking-wider text-destructive">
              Live Courses
            </span>
          </div>
          <h2 className="text-3xl font-bold text-foreground md:text-4xl">
            Explore Our Live Courses
          </h2>
        </motion.div>

        {/* Category Tabs */}
        <div className="mb-8 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? "default" : "outline"}
              onClick={() => setActiveCategory(category.id)}
              className="rounded-xl"
            >
              <category.icon className="mr-2 h-4 w-4" />
              <span className="hidden sm:inline">{category.label}</span>
              <span className="sm:hidden">{category.label.split(" ")[0]}</span>
              <span className="ml-2 text-xs opacity-70">{category.count}</span>
            </Button>
          ))}
        </div>

        {/* Courses Grid */}
        <div className="grid gap-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <CourseCard {...course} />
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
            className="rounded-xl"
            asChild
          >
            <Link href="/courses">
              View All Courses
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
