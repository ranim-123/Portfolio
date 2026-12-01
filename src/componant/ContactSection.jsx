import { Github, Linkedin, Mail, MapPin, Send } from "lucide-react";
import toast from "react-hot-toast";
import { cn } from "../lib/Utilites.js";
import { useState } from "react";

function ContactSection() {
  const [isSending, setIsSending] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  function handleFormSubmit(e) {
    e.preventDefault();
    if (isSending) return;

    setIsSending(true);
    toast("Thank you for your message!", {
      style: {
        background: "#070a20",
        color: "#fff",
        borderRadius: "20px",
      },
      duration: 3000,
    });

    setTimeout(() => {
      setIsSending(false);
      setFormData({ name: "", email: "", message: "" });
    }, 1000);
  }

  return (
    <section
      id="contact"
      className="py-24 px-4 md:px-12 lg:px-24 mx-auto relative bg-secondary/30"
    >
      <div className="container mx-auto max-w-5xl">
        <div className="mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
            Get In <span className="text-primary">Touch</span>
          </h2>
          <p className="text-center text-muted-foreground max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? Feel free to reach
            out. I&apos;m always open to new opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div className="space-y-8 text-left">
            <h3 className="text-2xl font-semibold">Contact Information</h3>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/20 shrink-0">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium">Email</h4>
                  <a
                    href="mailto:ranim.taieb@univ-constantine2.dz"
                    className="text-muted-foreground hover:text-primary transition-colors break-all"
                  >
                    ranim.taieb@univ-constantine2.dz
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/20 shrink-0">
                  <Github className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium">GitHub</h4>
                  <a
                    href="https://github.com/ranim-123"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    github.com/ranim-123
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/20 shrink-0">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium">Location</h4>
                  <span className="text-muted-foreground">
                    Constantine, Algeria
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <h4 className="font-medium mb-4">Connect with me</h4>
              <div className="flex space-x-4">
                <a
                  href="https://github.com/ranim-123"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2.5 rounded-full bg-card border border-border hover:text-primary hover:border-primary/50 transition-colors"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a
                  href="mailto:ranim.taieb@univ-constantine2.dz"
                  aria-label="Email"
                  className="p-2.5 rounded-full bg-card border border-border hover:text-primary hover:border-primary/50 transition-colors"
                >
                  <Mail className="h-5 w-5" />
                </a>
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2.5 rounded-full bg-card border border-border hover:text-primary hover:border-primary/50 transition-colors"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="bg-card p-8 rounded-lg shadow-xs border border-border space-y-4 text-left">
            <h3 className="text-2xl md:text-3xl font-semibold text-center mb-6">
              Send a Message
            </h3>
            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 placeholder:text-muted-foreground/60"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="Email"
                  className="block text-sm font-medium mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  name="Email"
                  id="Email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 placeholder:text-muted-foreground/60"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-2"
                >
                  Message
                </label>
                <textarea
                  name="message"
                  id="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 placeholder:text-muted-foreground/60 resize-none"
                  placeholder="Write your message..."
                />
              </div>

              <div>
                <button
                  disabled={isSending}
                  type="submit"
                  className={cn(
                    "mx-auto cosmic-button w-full flex items-center justify-center gap-2"
                  )}
                >
                  {isSending ? "Sending..." : "Send Message"}
                  <Send size={16} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
