"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import {
  FileText,
  Download,
  Eye,
  Plus,
  Trash2,
  GripVertical,
  User,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  GraduationCap,
  Award,
  Link2,
  Save,
} from "lucide-react"

const initialCV = {
  personalInfo: {
    name: "Mohammad Asem Rashed",
    email: "asemrashed002@gmail.com",
    phone: "+880 1629998611",
    location: "Dhaka, Bangladesh",
    summary: "Aspiring cybersecurity professional with a passion for ethical hacking and network security. Currently pursuing certifications in Cyber Security & Ethical Hacking.",
  },
  experience: [
    {
      id: "1",
      title: "IT Support Intern",
      company: "Tech Solutions BD",
      duration: "Jan 2024 - Present",
      description: "Providing technical support and learning about network security practices.",
    },
  ],
  education: [
    {
      id: "1",
      degree: "Bachelor of Science in Computer Science",
      institution: "University of Dhaka",
      duration: "2021 - 2025",
      grade: "CGPA: 3.5/4.0",
    },
  ],
  skills: ["Network Security", "Ethical Hacking", "Python", "Linux", "Docker", "Git"],
  certifications: [
    { id: "1", name: "Cyber Security Basics", issuer: "FinanceAcademy", date: "Feb 2024" },
  ],
}

export default function CVBuilderPage() {
  const [cv, setCV] = useState(initialCV)
  const [activeSection, setActiveSection] = useState<string | null>(null)
  const [newSkill, setNewSkill] = useState("")

  const addSkill = () => {
    if (newSkill.trim() && !cv.skills.includes(newSkill.trim())) {
      setCV((prev) => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()],
      }))
      setNewSkill("")
    }
  }

  const removeSkill = (skill: string) => {
    setCV((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skill),
    }))
  }

  return (
    <div className="p-6 md:p-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground md:text-3xl">Build My CV</h1>
          <p className="text-muted-foreground">Create a professional CV to showcase your skills</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="rounded-xl">
            <Eye className="mr-2 h-4 w-4" />
            Preview
          </Button>
          <Button variant="outline" className="rounded-xl">
            <Download className="mr-2 h-4 w-4" />
            Download PDF
          </Button>
          <Button className="rounded-xl">
            <Save className="mr-2 h-4 w-4" />
            Save
          </Button>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Editor */}
        <div className="space-y-6">
          {/* Personal Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[20px] border border-border bg-card p-6"
          >
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
              <User className="h-5 w-5 text-primary" />
              Personal Information
            </h2>
            <div className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium">Full Name</label>
                <Input
                  value={cv.personalInfo.name}
                  onChange={(e) => setCV(prev => ({ ...prev, personalInfo: { ...prev.personalInfo, name: e.target.value } }))}
                  className="rounded-xl"
                />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium">Email</label>
                  <Input
                    type="email"
                    value={cv.personalInfo.email}
                    onChange={(e) => setCV(prev => ({ ...prev, personalInfo: { ...prev.personalInfo, email: e.target.value } }))}
                    className="rounded-xl"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium">Phone</label>
                  <Input
                    value={cv.personalInfo.phone}
                    onChange={(e) => setCV(prev => ({ ...prev, personalInfo: { ...prev.personalInfo, phone: e.target.value } }))}
                    className="rounded-xl"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Location</label>
                <Input
                  value={cv.personalInfo.location}
                  onChange={(e) => setCV(prev => ({ ...prev, personalInfo: { ...prev.personalInfo, location: e.target.value } }))}
                  className="rounded-xl"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Professional Summary</label>
                <Textarea
                  value={cv.personalInfo.summary}
                  onChange={(e) => setCV(prev => ({ ...prev, personalInfo: { ...prev.personalInfo, summary: e.target.value } }))}
                  className="rounded-xl min-h-[100px]"
                />
              </div>
            </div>
          </motion.div>

          {/* Experience */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-[20px] border border-border bg-card p-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
                <Briefcase className="h-5 w-5 text-primary" />
                Work Experience
              </h2>
              <Button variant="outline" size="sm" className="rounded-xl">
                <Plus className="mr-2 h-4 w-4" />
                Add
              </Button>
            </div>
            <div className="space-y-4">
              {cv.experience.map((exp) => (
                <div key={exp.id} className="rounded-xl border border-border p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 space-y-2">
                      <Input
                        value={exp.title}
                        placeholder="Job Title"
                        className="rounded-lg font-medium"
                      />
                      <div className="grid gap-2 md:grid-cols-2">
                        <Input value={exp.company} placeholder="Company" className="rounded-lg" />
                        <Input value={exp.duration} placeholder="Duration" className="rounded-lg" />
                      </div>
                      <Textarea
                        value={exp.description}
                        placeholder="Description"
                        className="rounded-lg min-h-[60px]"
                      />
                    </div>
                    <Button variant="ghost" size="icon" className="ml-2 text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-[20px] border border-border bg-card p-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
                <GraduationCap className="h-5 w-5 text-primary" />
                Education
              </h2>
              <Button variant="outline" size="sm" className="rounded-xl">
                <Plus className="mr-2 h-4 w-4" />
                Add
              </Button>
            </div>
            <div className="space-y-4">
              {cv.education.map((edu) => (
                <div key={edu.id} className="rounded-xl border border-border p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 space-y-2">
                      <Input
                        value={edu.degree}
                        placeholder="Degree"
                        className="rounded-lg font-medium"
                      />
                      <div className="grid gap-2 md:grid-cols-2">
                        <Input value={edu.institution} placeholder="Institution" className="rounded-lg" />
                        <Input value={edu.duration} placeholder="Duration" className="rounded-lg" />
                      </div>
                      <Input value={edu.grade} placeholder="Grade/CGPA" className="rounded-lg" />
                    </div>
                    <Button variant="ghost" size="icon" className="ml-2 text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Skills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="rounded-[20px] border border-border bg-card p-6"
          >
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
              <Award className="h-5 w-5 text-primary" />
              Skills
            </h2>
            <div className="flex flex-wrap gap-2 mb-4">
              {cv.skills.map((skill) => (
                <Badge
                  key={skill}
                  variant="secondary"
                  className="rounded-lg py-1.5 px-3 cursor-pointer hover:bg-destructive/10 group"
                  onClick={() => removeSkill(skill)}
                >
                  {skill}
                  <Trash2 className="ml-2 h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Badge>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                placeholder="Add a skill..."
                className="rounded-xl"
                onKeyDown={(e) => e.key === "Enter" && addSkill()}
              />
              <Button onClick={addSkill} className="rounded-xl">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Preview */}
        <div className="lg:sticky lg:top-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="rounded-[20px] border border-border bg-white p-8 shadow-lg"
          >
            <div className="mb-6 border-b border-border pb-6">
              <h1 className="text-2xl font-bold text-secondary">{cv.personalInfo.name}</h1>
              <div className="mt-2 flex flex-wrap gap-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Mail className="h-3.5 w-3.5" />
                  {cv.personalInfo.email}
                </span>
                <span className="flex items-center gap-1">
                  <Phone className="h-3.5 w-3.5" />
                  {cv.personalInfo.phone}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {cv.personalInfo.location}
                </span>
              </div>
              <p className="mt-4 text-sm text-foreground">{cv.personalInfo.summary}</p>
            </div>

            {/* Experience */}
            <div className="mb-6">
              <h2 className="mb-3 text-lg font-semibold text-secondary">Experience</h2>
              {cv.experience.map((exp) => (
                <div key={exp.id} className="mb-3">
                  <div className="flex justify-between">
                    <h3 className="font-medium text-foreground">{exp.title}</h3>
                    <span className="text-sm text-muted-foreground">{exp.duration}</span>
                  </div>
                  <p className="text-sm text-primary">{exp.company}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{exp.description}</p>
                </div>
              ))}
            </div>

            {/* Education */}
            <div className="mb-6">
              <h2 className="mb-3 text-lg font-semibold text-secondary">Education</h2>
              {cv.education.map((edu) => (
                <div key={edu.id} className="mb-3">
                  <div className="flex justify-between">
                    <h3 className="font-medium text-foreground">{edu.degree}</h3>
                    <span className="text-sm text-muted-foreground">{edu.duration}</span>
                  </div>
                  <p className="text-sm text-primary">{edu.institution}</p>
                  <p className="text-sm text-muted-foreground">{edu.grade}</p>
                </div>
              ))}
            </div>

            {/* Skills */}
            <div>
              <h2 className="mb-3 text-lg font-semibold text-secondary">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {cv.skills.map((skill) => (
                  <Badge key={skill} variant="outline" className="rounded-lg">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
