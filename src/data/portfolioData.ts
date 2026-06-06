export const portfolioData = {
  personal: {
    name: "Funny adi septiawan",
    title: "Web Programmer & Video Editor",
    summary: "An Information Systems student at Telkom University and a charismatic ENFJ with a strong mastery of public speaking. I am a highly communicative individual who excels at delivering ideas clearly and engaging with diverse audiences. While also possessing technical skills in video editing, my primary strength lies in professional communication and leadership, driven by my passion for connecting with people and effective storytelling.",
    github: "https://github.com/Fnyyy",
    email: "contact@example.com",
    instagram: "https://instagram.com/fnnyy_ad",
    whatsapp: "https://wa.me/6282333002084"
  },
  experience: [
    {
      id: "exp-1",
      title: "Video Editor",
      company: "DOTIndonesia",
      period: "Nov 2023 - Apr 2024",
      description: "During my internship as a video editor, I was responsible for editing raw footage, creating engaging content, and ensuring the final videos met the quality standards set by the team. I collaborated with the production team to assemble footage, add special effects, and refine the overall video presentation to align with project objectives."
    },
    {
      id: "exp-2",
      title: "Freelance Video Editor",
      company: "Self-Employed",
      period: "Jan 2020 - Present",
      description: "My expertise spans across cinematic storytelling, motion graphics, and dynamic editing techniques, which I use to enhance visual narratives. I have worked with various clients to deliver high-quality, visually compelling videos that align with their brand vision and target audience."
    }
  ],
  organization: [
    {
      id: "org-1",
      title: "Human Relation",
      company: "Roadshow Committee ASKFM MALANG",
      period: "Dec 2024 - Feb 2025",
      description: "Responsible for effective coordination and communication among the committee, participants, and external parties during the roadshow event."
    },
    {
      id: "org-2",
      title: "Staff Media Information",
      company: "ASKFM MALANG",
      period: "Apr 2025 - Present",
      description: "Managed various media information channels to promote organizational activities and events. Assisted in the production and distribution process of digital content."
    },
    {
      id: "org-3",
      title: "Movie Making Head",
      company: "Student English Society",
      period: "Apr 2025 - Present",
      description: "Leading the movie making division, overseeing production and creative direction."
    },
    {
      id: "org-4",
      title: "Marketing",
      company: "FRI Punya Start up",
      period: "Sep 2025 - Present",
      description: "Managing marketing strategies and campaigns."
    },
    {
      id: "org-5",
      title: "Social Media And Project",
      company: "EDM Laboratory",
      period: "Oct 2025 - Present",
      description: "Handling social media presence and project management."
    }
  ],
  education: [
    {
      id: "edu-1",
      institution: "Telkom University Bandung",
      degree: "S1 Information Systems",
      period: "June 2024 - Present"
    },
    {
      id: "edu-2",
      institution: "SMK Telkom Malang",
      degree: "Software Engineering (RPL)",
      period: "July 2021 - July 2024"
    }
  ],
  skills: {
    programming: ["Java", "Node.js", "Dart", "HTML", "CSS", "Python", "React", "Laravel"],
    technical: ["Project Management", "Video Editing", "Public Relation", "Fullstack Engineering"],
    languages: ["English", "Indonesia"]
  },
  certifications: ["Front end engineer", "Video editor", "UKBI Certificate", "TOEFL"],
  awards: [
    "Gold Medal Math, Computer Science, English language, Bahasa Indonesia National Competition",
    "ESI East Java ML"
  ],
  // ==============================================================================
  // CARA MENAMBAHKAN PROJECT BARU:
  // 1. Copy salah satu blok yang ada di dalam array `projects` (mulai dari `{` sampai `},`)
  // 2. Paste di bawahnya, lalu ubah isinya sesuai project baru Anda.
  // 3. Pastikan `id` nya unik (misal: "proj-5").
  // 4. Setelah disimpan, buka halaman web Anda dan project baru akan otomatis muncul.
  // ==============================================================================
  projects: [
    {
      id: "proj-1",
      title: "Savings Synergy",
      category: "Web Development",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
      description: "A financial management application built to help users synergize their savings and track expenses effectively.",
      link: "#", // Ganti "#" dengan link web project Anda (misal: "https://savings-synergy.com")
      demoVideo: "https://link-google-drive-anda-disini.com" // Kosongkan atau hapus baris ini jika tidak ada video
    },
    {
      id: "proj-2",
      title: "Project Gabut",
      category: "Web Development",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80",
      description: "A fun side project exploring modern web technologies and creative UI interactions.",
      link: "#",
      demoVideo: ""
    },
    {
      id: "proj-3",
      title: "Lomba App",
      category: "Fullstack",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80",
      description: "An application built for a national competition, showcasing advanced features and responsive design.",
      link: "#"
    },
    {
      id: "proj-4",
      title: "Cinematic Reel 2024",
      category: "Video Editing",
      image: "https://images.unsplash.com/photo-1536240478700-b869070f9279?w=800&q=80",
      description: "A compilation of my best video editing works, featuring dynamic motion graphics and cinematic storytelling.",
      link: "#"
    }
  ]
};
