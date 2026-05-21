"use client"

import Link from "next/link"
import { Code, Briefcase, TrendingUp, Database, Palette, Cpu, ArrowRight } from "lucide-react"
import { motion } from "framer-motion"

const categories = [
  {
    id: "web",
    title: "Web & App Development",
    description: "Master modern web technologies and mobile app development",
    icon: Code,
    courses: 14,
    color: "bg-blue-500/10 text-blue-600",
    href: "/courses?category=web",
  },
  {
    id: "product",
    title: "Product Management",
    description: "Learn to build and manage successful products",
    icon: Briefcase,
    courses: 10,
    color: "bg-purple-500/10 text-purple-600",
    href: "/courses?category=product",
  },
  {
    id: "business",
    title: "Business & Marketing",
    description: "Grow your business with digital marketing strategies",
    icon: TrendingUp,
    courses: 12,
    color: "bg-green-500/10 text-green-600",
    href: "/courses?category=business",
  },
  {
    id: "data",
    title: "Data Engineering",
    description: "Build data pipelines and analytics solutions",
    icon: Database,
    courses: 8,
    color: "bg-orange-500/10 text-orange-600",
    href: "/courses?category=data",
  },
  {
    id: "creative",
    title: "Creatives & Design",
    description: "Create stunning visual designs and user experiences",
    icon: Palette,
    courses: 15,
    color: "bg-pink-500/10 text-pink-600",
    href: "/courses?category=creative",
  },
  {
    id: "ai",
    title: "AI & Machine Learning",
    description: "Build intelligent applications with AI and ML",
    icon: Cpu,
    courses: 6,
    color: "bg-cyan-500/10 text-cyan-600",
    href: "/courses?category=ai",
  },
]

export function LearningCategories() {
  return (
    <section className="bg-muted/30 py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
            Browse by Category
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Explore our comprehensive catalog of courses designed to help you build in-demand skills
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Link
                href={category.href}
                className="group block h-full rounded-[20px] bg-card p-6 shadow-sm transition-all hover:shadow-lg"
              >
                <div className={`mb-4 flex h-14 w-14 items-center justify-center rounded-xl ${category.color}`}>
                  <category.icon className="h-7 w-7" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  {category.title}
                </h3>
                <p className="mb-4 text-sm text-muted-foreground">
                  {category.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    {category.courses} courses
                  </span>
                  <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
