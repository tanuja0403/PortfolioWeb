import Profile from "../models/Profile.js";
import Project from "../models/Project.js";
import Experience from "../models/Experience.js";

export async function seedInitialData() {
  try {
    // 1. Seed Profile
    const profileCount = await Profile.countDocuments();
    if (profileCount === 0) {
      console.log("Seeding default profile...");
      await Profile.create({
        name: "Tanuja",
        headline: "Software Developer · MERN",
        bio: "I am a third-year engineering student and MERN stack developer who enjoys turning ideas into polished web experiences. I care about accessibility, maintainable code, and shipping features that feel intentional. Outside coursework, I explore AI-assisted workflows and full-stack patterns that map cleanly to production systems.",
        email: "hello@example.com",
        skills: [
          "React", "HTML", "CSS", "JavaScript", "Responsive UI",
          "Node.js", "Express.js", "REST APIs",
          "MongoDB", "Mongoose",
          "Git", "Figma", "Postman", "VS Code"
        ],
        social: {
          github: "https://github.com/tanuja0403/Portfolio",
          linkedin: "https://www.linkedin.com/in/yourusername"
        }
      });
    }

    // 2. Seed Projects
    const projectCount = await Project.countDocuments();
    if (projectCount === 0) {
      console.log("Seeding default projects...");
      await Project.insertMany([
        {
          title: "Portfolio Website",
          description: "A personal MERN portfolio with calm feminine aesthetics, typing animations, and scroll-driven reveals.",
          techStack: ["React", "Node.js", "MongoDB", "Express"],
          githubLink: "https://github.com/tanuja0403/Portfolio",
          liveLink: ""
        },
        {
          title: "Task Manager API",
          description: "RESTful task management API with JWT auth, CRUD operations, and role-based access control.",
          techStack: ["Node.js", "Express", "MongoDB", "JWT"],
          githubLink: "https://github.com/yourusername",
          liveLink: ""
        },
        {
          title: "Weather Dashboard",
          description: "Real-time weather app with location search, 5-day forecasts, and responsive charts.",
          techStack: ["React", "OpenWeather API", "Chart.js"],
          githubLink: "https://github.com/yourusername",
          liveLink: ""
        }
      ]);
    }

    // 3. Seed Experiences
    const experienceCount = await Experience.countDocuments();
    if (experienceCount === 0) {
      console.log("Seeding default experiences...");
      await Experience.insertMany([
        {
          type: "Internship",
          title: "Software Engineering Intern",
          org: "Company / Lab",
          period: "Summer 2025",
          description: "Shipped features on a MERN codebase; collaborated on API design and UI polish.",
          order: 0
        },
        {
          type: "Hackathon",
          title: "Finalist — Build for Good",
          org: "24-hour hackathon",
          period: "2025",
          description: "Built a prototype with React + Node; focused on UX clarity and demo storytelling.",
          order: 1
        },
        {
          type: "Certification",
          title: "MongoDB Associate Developer",
          org: "MongoDB University",
          period: "2024",
          description: "Validated data modeling and aggregation fundamentals.",
          order: 2
        }
      ]);
    }
  } catch (error) {
    console.error("Error seeding initial data:", error);
  }
}
