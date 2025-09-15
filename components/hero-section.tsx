"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react"
import { useEffect, useState } from "react"

export function HeroSection() {
  const [text, setText] = useState("")
  const fullText = "Frontend Developer"

  useEffect(() => {
    let i = 0
    const timer = setInterval(() => {
      setText(fullText.slice(0, i))
      i++
      if (i > fullText.length) {
        clearInterval(timer)
      }
    }, 100)
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="glass rounded-3xl p-8 md:p-12 neon-glow floating-animation">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
            <span className="text-gradient">Creative</span>
            <br />
            <span className="text-foreground">{text}</span>
            <span className="animate-pulse text-primary">|</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            Crafting beautiful, responsive, and interactive web experiences with modern technologies and creative design
            solutions.
          </p>
  
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
<Button
  size="lg"
  className="neon-glow-hover pulse-glow"
  onClick={() => {
    const section = document.getElementById("portfolio");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }}
>
  View My Work
</Button>
<Button
  variant="outline"
  size="lg"
  className="glass neon-glow-hover bg-transparent"
  onClick={() => {
    const section = document.getElementById("contact");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }}
>
  Contact Me
</Button>

          </div>

          <div className="flex justify-center space-x-6">
<Button variant="ghost" size="sm" className="neon-glow-hover" asChild>
  <a href="https://github.com/se4451" target="_blank" rel="noopener noreferrer">
    <Github className="h-6 w-6" />
  </a>
</Button>

<Button variant="ghost" size="sm" className="neon-glow-hover" asChild>
  <a href="https://www.linkedin.com/in/saeed-ebrahimi-b21204379" target="_blank" rel="noopener noreferrer">
    <Linkedin className="h-6 w-6" />
  </a>
</Button>

<Button variant="ghost" size="sm" className="neon-glow-hover" asChild>
  <a 
    href="https://mail.google.com/mail/?view=cm&fs=1&to=ebrahimi.s1382@gmail.com" 
    target="_blank" 
    rel="noopener noreferrer"
  >
    <Mail className="h-6 w-6" />
  </a>
</Button>


          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown className="h-6 w-6 text-primary" />
        </div>
      </div>
    </section>
  )
}
