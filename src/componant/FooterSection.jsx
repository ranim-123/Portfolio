import { ArrowUp, Github } from "lucide-react";

function FooterSection() {
  return (
    <div className="py-10 px-6 bg-card relative border-t border-border mt-12 flex flex-wrap justify-between items-center gap-4">
      <p className="text-md py-2 text-muted-foreground">
        &copy; {new Date().getFullYear()} Ranim Taieb. All rights reserved.
      </p>
      <div className="flex items-center gap-3">
        <a
          href="https://github.com/ranim-123"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          className="bg-background p-2.5 border border-border rounded-full hover:bg-background/70 hover:text-primary transition duration-300"
        >
          <Github size={20} />
        </a>
        <a
          href="#home"
          aria-label="Back to top"
          className="bg-background p-2.5 border border-border rounded-full hover:bg-background/70 hover:text-primary transition duration-300 active:border-primary"
        >
          <ArrowUp size={20} />
        </a>
      </div>
    </div>
  );
}

export default FooterSection;
