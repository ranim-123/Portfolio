import { ArrowRight, ExternalLink, Github } from "lucide-react";

function ProjectsSection() {
  const projects = [
    {
      id: 1,
      title: "Project 1",
      description: "A beautiful landing page app built with React and Tailwind CSS.",
      image: "/project/project-1.webp",
      tags: ["React", "Tailwind CSS", "JavaScript"],
      githubUrl: "https://github.com/ranim-123",
    },
    {
      id: 2,
      title: "Project 2",
      description: "A modern agency landing page built with React and Tailwind CSS.",
      image: "/project/project-2.webp",
      tags: ["React", "Tailwind CSS", "CSS3"],
      githubUrl: "https://github.com/ranim-123",
    },
    {
      id: 3,
      title: "Project 3",
      description: "A dark-mode analytics dashboard interface built with React and Tailwind CSS.",
      image: "/project/project-3.webp",
      tags: ["React", "Tailwind CSS"],
      githubUrl: "https://github.com/ranim-123",
    },
  ];

  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-center text-3xl md:text-4xl font-semibold mt-10 mb-6">
          Featured <span className="text-primary">Projects</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my projects. Each project was carefully designed and
          built using React, Tailwind CSS, and other modern technologies.
        </p>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-card rounded-lg overflow-hidden shadow-xs border border-border card-hover flex flex-col text-left"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  src={project.image}
                  alt={project.title}
                />
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-primary/15 border border-primary/30 text-primary px-2.5 py-0.5 rounded-full text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {project.description}
                  </p>
                </div>

                <div className="flex items-center space-x-3 pt-2">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} Live Preview`}
                    className="text-foreground/80 hover:text-primary transition-colors duration-300"
                  >
                    <ExternalLink size={20} />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} GitHub Repository`}
                    className="text-foreground/80 hover:text-primary transition-colors duration-300"
                  >
                    <Github size={20} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit inline-flex items-center mx-auto gap-2"
            href="https://github.com/ranim-123"
            target="_blank"
            rel="noopener noreferrer"
          >
            Check My GitHub <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;
