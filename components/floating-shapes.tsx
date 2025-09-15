export function FloatingShapes() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Floating gradient shapes */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur-3xl floating-animation" />
      <div
        className="absolute top-3/4 right-1/4 w-96 h-96 bg-gradient-to-r from-accent/15 to-primary/15 rounded-full blur-3xl floating-animation"
        style={{ animationDelay: "2s" }}
      />
      <div
        className="absolute top-1/2 left-1/2 w-48 h-48 bg-gradient-to-r from-primary/10 to-accent/10 rounded-full blur-2xl floating-animation"
        style={{ animationDelay: "4s" }}
      />
      <div
        className="absolute top-1/6 right-1/3 w-32 h-32 bg-gradient-to-r from-accent/25 to-primary/25 rounded-full blur-2xl floating-animation"
        style={{ animationDelay: "1s" }}
      />
      <div
        className="absolute bottom-1/4 left-1/6 w-80 h-80 bg-gradient-to-r from-primary/12 to-accent/12 rounded-full blur-3xl floating-animation"
        style={{ animationDelay: "3s" }}
      />
    </div>
  )
}
