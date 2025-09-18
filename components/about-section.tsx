import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function AboutSection() {
  const skills = [
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Vue.js",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "Sass",
    "Git",
    "Vercel",
  ]

  const experience = [
    {
      title: "Frontend Developer",
      description:
        "Developed responsive web applications for various clients, collaborated with design teams, and optimized application performance.",
    },
    {
      title: "freecodecamp certificate",
      description: (
  <>
    🎉 Excited to share that I’ve earned my Front-End Developer certification from freeCodeCamp
    <br /><br />
    Along the way:
    <br />
    ✨ Learned HTML, CSS, and JavaScript hands-on
    <br />
    ✨ Built 5 React projects and strengthened modern web development skills
    <br />
    ✨ Gained experience in responsive design and UX principles
    <br /><br />
    Looking forward to creating more real-world projects and applying my skills! 💻
  </>
)
,
      image: "/001.jpg",
    },
    {
      title: "Senior Web Developer",
      company: "StartUp",
      description:
        "Built interactive web interfaces, maintained existing codebases, and learned modern development practices.",
    },
  ]

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-gradient">About Me</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Passionate frontend developer with expertise in modern web technologies
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* About Content */}
          <div className="space-y-6">
            <Card className="glass neon-glow-hover">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-gradient">My Story</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  I'm `Saeed Ebrahimi`, a passionate frontend developer with over 4 years of experience creating beautiful, functional,
                  and user-friendly web applications. My journey started with a curiosity about how websites work, and
                  it has evolved into a deep love for crafting digital experiences.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  I specialize in modern JavaScript frameworks, responsive design, and performance optimization. I
                  believe in writing clean, maintainable code and staying up-to-date with the latest industry trends and
                  best practices.
                </p>
              </CardContent>
            </Card>

            {/* Skills */}
            <Card className="glass neon-glow-hover">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6 text-gradient">Skills & Technologies</h3>
                <div className="flex flex-wrap gap-3">
                  {skills.map((skill, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="px-3 py-1 text-sm bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors duration-200"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Experience */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gradient">Experience</h3>
            {experience.map((exp, index) => (
              <Card key={index} className="glass neon-glow-hover">
                <CardContent className="p-6">
                  {/* نمایش عکس اگر وجود داشت */}
                  {exp.image && (
                    <img
                      src={exp.image}
                      alt={exp.title}
                      className="w-full h-48 object-cover rounded-md mb-4"
                    />
                  )}
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-xl font-semibold">{exp.title}</h4>
                  </div>
                  {exp.company && (
                    <p className="text-primary font-medium mb-3">{exp.company}</p>
                  )}
                  <p className="text-muted-foreground leading-relaxed">{exp.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
