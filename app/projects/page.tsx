import React from 'react'

const page = () => {

  const projects = [
    {
      title: "Projet 1",
      description: "Une application web React moderne.",
      link: "https://github.com/monprofil/projet1",
    },
    {
      title: "Projet 2",
      description: "Un site portfolio responsive avec Next.js.",
      link: "https://github.com/monprofil/projet2",
    },
  ];
  
  return (
   <section className="page-section">
    <h1>Projets</h1>
    <ul>
      {projects.map(({ title, description, link }) => (
        <li key={title} className="project-item">
          <a href={link} target="_blank" rel="noreferrer" className="project-link">
            <h2>{title}</h2>
            <p>{description}</p>
          </a>
        </li>
      ))}
    </ul>
  </section>
  )
}

export default page



