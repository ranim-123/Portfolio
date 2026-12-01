import React, { useState } from "react";

const SKILLS = [
  // Languages
  { name: "Python", category: "Languages" },
  { name: "PHP", category: "Languages" },
  { name: "JavaScript", category: "Languages" },
  { name: "TypeScript", category: "Languages" },
  { name: "Java", category: "Languages" },
  { name: "Dart", category: "Languages" },
  { name: "C++", category: "Languages" },
  { name: "Assembly", category: "Languages" },

  // Web & Mobile
  { name: "Next.js", category: "Web & Mobile" },
  { name: "React", category: "Web & Mobile" },
  { name: "Tailwind CSS", category: "Web & Mobile" },
  { name: "JavaFX", category: "Web & Mobile" },
  { name: "Node.js", category: "Web & Mobile" },
  { name: "Express.js", category: "Web & Mobile" },
  { name: "Flutter", category: "Web & Mobile" },
  { name: "HTML5", category: "Web & Mobile" },
  { name: "CSS3", category: "Web & Mobile" },

  // Databases
  { name: "PostgreSQL", category: "Databases" },
  { name: "Oracle", category: "Databases" },
  { name: "MongoDB", category: "Databases" },
  { name: "Cassandra", category: "Databases" },
  { name: "Neo4j", category: "Databases" },
  { name: "Redis", category: "Databases" },

  // Tools & Cloud
  { name: "Cloudflare", category: "Tools & Cloud" },
  { name: "Docker", category: "Tools & Cloud" },
  { name: "Git", category: "Tools & Cloud" },
  { name: "GitHub", category: "Tools & Cloud" },
];

const CATEGORIES = [
  "All",
  "Languages",
  "Web & Mobile",
  "Databases",
  "Tools & Cloud",
];

function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredSkills =
    selectedCategory === "All"
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-center text-3xl md:text-4xl font-semibold mt-10 mb-10">
          My <span className="text-primary">Skills</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-3">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2 rounded-full border border-primary/30 transition-all duration-300 cursor-pointer active:scale-95 ${
                selectedCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "hover:text-primary"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {filteredSkills.map((skill) => (
            <div
              key={`${skill.category}-${skill.name}`}
              className="bg-card p-5 rounded-lg border border-border shadow-md hover:shadow-lg transition-all duration-300 card-hover text-left"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <h3 className="font-bold text-lg">{skill.name}</h3>
                <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/25">
                  {skill.category}
                </span>
              </div>
              <div className="w-full h-1.5 bg-secondary/70 rounded-full overflow-hidden">
                <div className="h-full w-full bg-primary/70 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
