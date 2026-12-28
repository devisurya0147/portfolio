/**
 * Knowledge Base for Surya Teja Devi's Portfolio Terminal
 * Contains all information about the portfolio owner
 */

export const knowledgeBase = {
  personal: {
    name: "Surya Teja Devi",
    identities: [
      "Developer",
      "Software Engineer",
      "Cybersecurity Enthusiast",
      "Cyber Security Professional",
      "Full-Stack Developer",
      "AI/ML Security Enthusiast"
    ],
    summary: "I am interested in building secure CI/CD pipelines, automating infrastructure, containerization, monitoring and application security.",
    technicalInterests: [
      "DevOps Engineering",
      "DevSecOps Automation",
      "CI/CD Pipeline Security",
      "Linux Administration",
      "Infrastructure as Code",
      "Docker and Containerization",
      "Cloud Infrastructure",
      "Security Monitoring",
      "Application Security"
    ]
  },

  skills: {
    languages: ["Java", "JavaScript", "Python", "C++"],
    frameworks: ["React.js", "Node.js", "Express.js", "TypeScript", "Tailwind CSS", "Material UI"],
    databases: ["Firebase", "MySQL", "MongoDB"],
    cybersecurity: [
      "Burp Suite",
      "Nmap",
      "Wireshark",
      "OSSEC",
      "Recon & Google/GitHub Dorking"
    ],
    devops: [
      "Linux",
      "Bash",
      "Git",
      "GitHub Actions",
      "Docker",
      "Docker Compose",
      "Jenkins",
      "Ansible",
      "Terraform"
    ],
    cloudInfrastructure: [
      "AWS Fundamentals",
      "Floci",
      "Infrastructure as Code"
    ],
    monitoring: ["Prometheus", "Grafana"],
    devSecOps: [
      "CI/CD Security",
      "Gitleaks",
      "Semgrep",
      "Trivy",
      "SAST",
      "Dependency Scanning",
      "Container Security",
      "SBOM",
      "OWASP",
      "Vulnerability Assessment and Penetration Testing"
    ],
    expertise: [
      "Full-Stack Development",
      "Cybersecurity & DevSecOps",
      "Cloud Infrastructure & Automation",
      "AI/ML for Security",
      "Threat Detection",
      "Secure System Design"
    ]
  },

  projects: [
    {
      name: "NetMoat – Wi-Fi Security Monitoring Platform with DevSecOps Pipeline",
      tech: [
        "Node.js",
        "Express.js",
        "React",
        "TypeScript",
        "Docker",
        "Docker Compose",
        "Nginx",
        "Prometheus",
        "Grafana",
        "GitHub Actions",
        "Gitleaks",
        "Semgrep",
        "Trivy"
      ],
      description: "A Wi-Fi security monitoring platform that identifies suspicious and rogue wireless networks, detects potential Evil Twin attacks and provides security monitoring.",
      features: [
        "Wi-Fi network scanning",
        "Rogue access point detection",
        "Evil Twin detection",
        "Security classification and alerts",
        "Prometheus metrics collection",
        "Grafana dashboards",
        "Automated CI security scanning",
        "Container vulnerability scanning"
      ],
      github: "https://github.com/SuryaTejaDevi/NetMoat"
    },
    {
      name: "Secure CI/CD Pipeline – DevSecOps Automation",
      tech: [
        "Git",
        "GitHub Actions",
        "Docker",
        "Terraform",
        "Floci",
        "Gitleaks",
        "Semgrep",
        "Trivy",
        "npm audit",
        "SBOM",
        "CI/CD"
      ],
      description: "A security-focused CI/CD pipeline integrating automated security testing, container scanning, infrastructure security checks, SBOM generation and deployment automation.",
      features: [
        "Automated CI/CD workflows",
        "Secret detection",
        "Static application security testing",
        "Dependency vulnerability scanning",
        "Docker image vulnerability scanning",
        "Terraform security validation",
        "Security gates to block vulnerable builds",
        "SBOM generation",
        "Deployment automation using Floci",
        "Local cloud simulation using Floci"
      ],
      github: "https://github.com/SuryaTejaDevi/SecureFlow"
    }
  ],

  projectExperience: [
    "NetMoat – Wi-Fi Security Monitoring Platform.",
    "Secure CI/CD Pipeline – DevSecOps Automation."
  ],

  education: {
    degree: "Bachelor of Technology (B.Tech) in Computer Science and Engineering (Cyber Security)",
    period: "2022–2026",
    institution: "CMR College of Engineering & Technology",
    continuousLearning: [
      "DevOps and DevSecOps Engineering",
      "Linux and System Administration",
      "Cloud Infrastructure and Automation",
      "Infrastructure as Code",
      "CI/CD Pipeline Security",
      
    ]
  },

  certifications: [
    "Linux Training / Certification – Ashok IT Technologies\n   • Completed Linux training at Ashok IT Technologies.\n   • Gained practical knowledge of Linux commands and system administration.\n   • Learned file and directory management, permissions, users, processes and shell operations.",
    
  ],

  experience: [],

  leadership: [
    {
      role: "Department Coordinator",
      organization: "Azura Event, CMRCET",
      period: "2025",
      description: "Organized and coordinated student activities"
    },
    {
      role: "GFG Campus Mantri",
      organization: "GeeksforGeeks, CMRCET",
      period: "2024–2026",
      description: "Represented GeeksforGeeks at the campus level; supported technical events and student engagement; encouraged coding practice, DSA learning and competitive programming"
    },
    {
      role: "Student Council Member",
      organization: "CMR College of Engineering",
      period: "2022–2026",
      description: "Participated in student coordination and campus activities; supported technical workshops and student engagement initiatives; contributed to communication between students and college administration"
    },
    {
      role: "Community Involvement",
      description: "Participated in cybersecurity awareness initiatives; engaged with bug bounty and open-source communities; continued learning through technical communities and practical security research"
    }
  ],

  contact: {
    email: "devisuryateja823@gmail.com",
    linkedin: "linkedin.com/in/suryatejadevi",
    github: "github.com/SuryaTejaDevi",
    twitter: "@SuryaTeja_24"
  }
}

/**
 * Get all knowledge chunks as searchable text
 */
export const getKnowledgeChunks = () => {
  const chunks = []

  // Personal info
  chunks.push({
    category: "personal",
    text: `Name: ${knowledgeBase.personal.name}. Computer Science graduate focused on DevOps, DevSecOps and Cybersecurity. ${knowledgeBase.personal.summary} Technical interests: ${knowledgeBase.personal.technicalInterests.join(", ")}`,
    keywords: ["name", "who", "about", "identity", "professional", "developer", "engineer", "cybersecurity", "devops", "devsecops"]
  })

  // Skills
  chunks.push({
    category: "skills",
    text: `DevOps: ${knowledgeBase.skills.devops.join(", ")}. DevSecOps and Application Security: ${knowledgeBase.skills.devSecOps.join(", ")}, ${knowledgeBase.skills.cybersecurity.join(", ")}. Cloud and Infrastructure: ${knowledgeBase.skills.cloudInfrastructure.join(", ")}. Monitoring and Observability: ${knowledgeBase.skills.monitoring.join(", ")}. Programming Languages: ${knowledgeBase.skills.languages.join(", ")}. Development Technologies: ${knowledgeBase.skills.frameworks.join(", ")}, ${knowledgeBase.skills.databases.join(", ")}. Expertise: ${knowledgeBase.skills.expertise.join(", ")}`,
    keywords: ["skills", "technologies", "languages", "frameworks", "tools", "expertise", "what can", "proficient"]
  })

  // Projects
  knowledgeBase.projects.forEach(project => {
    chunks.push({
      category: "projects",
      text: `${project.name}: ${project.description}. Technologies: ${Array.isArray(project.tech) ? project.tech.join(", ") : project.tech}${project.features ? `. Key features: ${project.features.join(", ")}` : ""}${project.github ? `. GitHub: ${project.github}` : ""}`,
      keywords: ["project", "built", "created", "developed", project.name.toLowerCase(), ...project.tech.map(t => t.toLowerCase())]
    })
  })

  // Education
  chunks.push({
    category: "education",
    text: `Education: ${knowledgeBase.education.degree} (${knowledgeBase.education.period}) at ${knowledgeBase.education.institution}. Continuous learning: ${knowledgeBase.education.continuousLearning.join(", ")}`,
    keywords: ["education", "degree", "college", "university", "studied", "learning", "background"]
  })

  // Certifications
  chunks.push({
    category: "certifications",
    text: `Certifications and training: ${knowledgeBase.certifications.join("\n")}`,
    keywords: ["certification", "certified", "certificate", "award", "achievement"]
  })

  // Employment and project experience
  knowledgeBase.experience.forEach(exp => {
    chunks.push({
      category: "experience",
      text: `${exp.role} at ${exp.company} (${exp.period}): ${exp.details.join(". ")}`,
      keywords: ["experience", "work", "intern", "job", "career", "professional", exp.role.toLowerCase(), exp.company.toLowerCase()]
    })
  })
  chunks.push({
    category: "experience",
    text: `Professional Experience: ${knowledgeBase.experience.length ? knowledgeBase.experience.map(exp => `${exp.role} at ${exp.company} (${exp.period})`).join("; ") : "No formal professional employment experience listed."} DevOps and DevSecOps project experience: ${knowledgeBase.projectExperience.join("; ")}`,
    keywords: ["experience", "work", "job", "career", "professional", "employment", "devops projects", "devsecops projects", ...knowledgeBase.projectExperience.map(project => project.toLowerCase())]
  })

  // Leadership
  knowledgeBase.leadership.forEach(lead => {
    chunks.push({
      category: "leadership",
      text: `${lead.role}${lead.organization ? ` at ${lead.organization}` : ""}${lead.period ? ` (${lead.period})` : ""}: ${lead.description}`,
      keywords: ["leadership", "coordinator", "council", "community", "organize", "workshop", "hackathon"]
    })
  })

  // Contact
  chunks.push({
    category: "contact",
    text: `Contact: Email ${knowledgeBase.contact.email}, LinkedIn ${knowledgeBase.contact.linkedin}, GitHub ${knowledgeBase.contact.github}, Twitter ${knowledgeBase.contact.twitter}`,
    keywords: ["contact", "email", "linkedin", "github", "twitter", "reach", "connect", "social"]
  })

  return chunks
}

