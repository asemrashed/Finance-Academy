"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { motion } from "framer-motion"
import {
  Search,
  MapPin,
  Briefcase,
  Clock,
  DollarSign,
  Building2,
  ExternalLink,
  Filter,
  Bookmark,
  BookmarkCheck,
} from "lucide-react"

const jobs = [
  {
    id: "1",
    title: "Cyber Security Analyst",
    company: "TechSecure Ltd.",
    logo: "https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=100&h=100&fit=crop",
    location: "Dhaka, Bangladesh",
    type: "Full-time",
    salary: "৳60,000 - ৳80,000",
    postedDate: "2 days ago",
    tags: ["Security", "Network", "Entry Level"],
    isSaved: false,
  },
  {
    id: "2",
    title: "Junior Penetration Tester",
    company: "CyberShield Inc.",
    logo: "https://images.unsplash.com/photo-1614680376408-81e91ffe3db7?w=100&h=100&fit=crop",
    location: "Remote",
    type: "Full-time",
    salary: "৳50,000 - ৳70,000",
    postedDate: "3 days ago",
    tags: ["Pentesting", "Ethical Hacking", "Remote"],
    isSaved: true,
  },
  {
    id: "3",
    title: "DevOps Engineer",
    company: "CloudNine Solutions",
    logo: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop",
    location: "Dhaka, Bangladesh",
    type: "Full-time",
    salary: "৳80,000 - ৳120,000",
    postedDate: "1 week ago",
    tags: ["Docker", "Kubernetes", "CI/CD"],
    isSaved: false,
  },
  {
    id: "4",
    title: "Security Operations Center (SOC) Analyst",
    company: "SecureNet BD",
    logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop",
    location: "Chittagong, Bangladesh",
    type: "Full-time",
    salary: "৳45,000 - ৳65,000",
    postedDate: "5 days ago",
    tags: ["SOC", "SIEM", "Monitoring"],
    isSaved: false,
  },
  {
    id: "5",
    title: "Cloud Security Specialist",
    company: "Global Tech BD",
    logo: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=100&h=100&fit=crop",
    location: "Remote",
    type: "Contract",
    salary: "৳100,000 - ৳150,000",
    postedDate: "1 day ago",
    tags: ["AWS", "Azure", "Cloud Security"],
    isSaved: true,
  },
]

export default function JobsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [savedJobs, setSavedJobs] = useState<string[]>(
    jobs.filter((j) => j.isSaved).map((j) => j.id)
  )

  const filteredJobs = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  const toggleSaveJob = (jobId: string) => {
    setSavedJobs((prev) =>
      prev.includes(jobId) ? prev.filter((id) => id !== jobId) : [...prev, jobId]
    )
  }

  return (
    <div className="p-6 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">Job Board</h1>
        <p className="text-muted-foreground">Find opportunities matching your skills</p>
      </div>

      {/* Search and Filters */}
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative max-w-md flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search jobs, companies, or skills..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 rounded-xl"
          />
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="rounded-xl">
            <Filter className="mr-2 h-4 w-4" />
            Filters
          </Button>
          <Button variant="outline" className="rounded-xl">
            <MapPin className="mr-2 h-4 w-4" />
            Location
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="mb-6 flex gap-4 text-sm text-muted-foreground">
        <span>{filteredJobs.length} jobs found</span>
        <span>•</span>
        <span>{savedJobs.length} saved</span>
      </div>

      {/* Job Listings */}
      <div className="space-y-4">
        {filteredJobs.map((job, index) => (
          <motion.div
            key={job.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="rounded-[20px] border border-border bg-card p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div className="flex gap-4">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-muted">
                  <Image
                    src={job.logo}
                    alt={job.company}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground hover:text-primary transition-colors cursor-pointer">
                    {job.title}
                  </h3>
                  <p className="text-muted-foreground">{job.company}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Briefcase className="h-3.5 w-3.5" />
                      {job.type}
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign className="h-3.5 w-3.5" />
                      {job.salary}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {job.postedDate}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {job.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="rounded-lg">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex gap-2 md:flex-col">
                <Button className="flex-1 rounded-xl md:flex-none">
                  Apply Now
                  <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-xl"
                  onClick={() => toggleSaveJob(job.id)}
                >
                  {savedJobs.includes(job.id) ? (
                    <BookmarkCheck className="h-4 w-4 text-primary" />
                  ) : (
                    <Bookmark className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredJobs.length === 0 && (
        <div className="py-16 text-center">
          <Briefcase className="mx-auto h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-lg font-semibold text-foreground">No jobs found</h3>
          <p className="text-muted-foreground">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  )
}
