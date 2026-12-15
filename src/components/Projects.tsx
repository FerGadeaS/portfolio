
const projects = [
  {
    title: 'Reconocimiento facial y de emociones en el aula',
    description:
      'Sistema web desarrollado con Django que utiliza reconocimiento facial para identificar estudiantes y analizar sus emociones en tiempo real durante una clase. Incluye gestión de usuarios, reconocimiento por roles y generación de reportes de sesiones.',
    technologies: ['Python', 'Django', 'TensorFlow', 'OpenCV', 'MySQL'],
    type: 'Proyecto académico',
    status: 'Publicado',
    github: 'https://github.com/FerGadeaS/reconocimiento-facial-emociones',
  },
  {
    title: 'Pizarra colaborativa en tiempo real',
    description:
      'Aplicación desarrollada en Java que permite a múltiples usuarios interactuar con una pizarra compartida en tiempo real. Implementa una arquitectura cliente-servidor y utiliza hilos y mecanismos de concurrencia para gestionar múltiples conexiones y solicitudes simultáneas.',
    technologies: ['Java', 'Arquitectura Cliente-Servidor', 'Concurrencia', 'Sockets', 'MySQL'],
    type: 'Proyecto académico',
    status: 'Publicado',
    github: 'https://github.com/FerGadeaS/pizarra-colaborativa-java',
  },
  {
    title: 'Sistema de registro de asistencia mediante QR',
    description:
      'Aplicaciones para registrar asistencia mediante códigos QR y almacenar registros en bases de datos.',
    technologies: ['Android Studio', 'Firebase', 'PHP', 'MySQL'],
    type: 'Proyecto académico',
    status: 'En preparación',
    github: null,
  },
];

function Projects() {
  return (
    <section id="proyectos" className="projects-section">
      <div className="section-heading">
        <span className="section-label">Mi trabajo</span>
        <h2>Proyectos destacados</h2>
        <p>
          Algunos proyectos que he desarrollado durante mi formación
          en Ciencias de la Computación.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <span className="project-type">{project.type}</span>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="project-technologies">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            <div className="project-footer">
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  Ver en GitHub ↗
                </a>
              ) : (
                <span className="project-status">
                  {project.status}
                </span>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
