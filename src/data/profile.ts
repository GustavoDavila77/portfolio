import type { Profile, SocialLink } from '../types/index';

export const profile: Profile = {
  name: 'Alexander Ayala',
  title: 'Backend Software Engineer',
  bio: 'Ingeniero de Software con 4 años de experiencia especializado en el diseño y despliegue de soluciones escalables. Poseo un dominio profundo de Node.js y Express para la creación de APIs REST, complementado con un manejo experto de bases de datos relacionales y no relacionales.\n\nMi valor diferencial reside en la capacidad de traducir necesidades técnicas en productos funcionales y eficientes. Me apasiona construir arquitecturas robustas que no solo resuelvan problemas actuales, sino que estén preparadas para el crecimiento futuro. La calidad técnica y la optimización de procesos son los pilares que guían cada uno de mis proyectos.\n\nMe caracterizo por una alta adaptabilidad y un aprendizaje acelerado ante los constantes cambios del ecosistema tecnológico. Disfruto enfrentando nuevos retos que me permitan integrar herramientas innovadoras y mantenerme a la vanguardia. Mi objetivo es aportar soluciones creativas y de alto impacto que impulsen el éxito de cada equipo en el que participo.',
  email: 'davila.gmail.com',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alexander',
  socials: [
    {
      name: 'GitHub',
      url: 'https://github.com/GustavoDavila77',
      icon: 'github',
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/gustavo-davila7/',
      icon: 'linkedin',
    },
  ],
};