export default function Experience() {
  const experiences = [
    {
      id: 1,
      title: "Frontend Developer",
      company: "Deloitte USI",
      location: "Bengaluru",
      duration: "Sept 2022 – Jan 2024",
      description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolore, ius",
      achievements: [
        "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolore, iusto. Saepe nobis, adipisci molestias molestiae aspernatur mollitia consequatur ex. Blanditi",
        "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolore, iusto. Saepe nob",
        "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolore, iusto. Saepe ",
        "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolore, iusto. Saepe nobis, adipisci molest"
      ],
      technologies: ["React.js", "JavaScript", "REST APIs", "Context API", "Git", "CI/CD"]
    },
    {
      id: 2,
      title: "Android Developer - SDE Intern",
      company: "Samsung R&D",
      location: "Noida",
      duration: "Jan 2022 – Mar 2022",
      description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolore",
      achievements: [
        "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolore, iusto. Saepe no",
        "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolore, iusto. Saepe nobis, adipisci moles",
        "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolore, iusto. Saepe not"
      ],
      technologies: ["Kotlin", "Android Studio", "XML", "Agile"]
    }
  ];

  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2 className="section-title">-EXPERIENCE-</h2>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={exp.id} className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="experience-header">
                  <div>
                    <h3 className="job-title">{exp.title}</h3>
                    <p className="company">{exp.company} • {exp.location}</p>
                  </div>
                  <span className="duration">{exp.duration}</span>
                </div>

                <p className="job-description">{exp.description}</p>

                <ul className="achievements">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i}>{achievement}</li>
                  ))}
                </ul>

                <div className="tech-stack">
                  {exp.technologies.map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}