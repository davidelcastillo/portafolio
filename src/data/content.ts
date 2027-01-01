// Copy comes from PORTFOLIO_David_Del_Castillo.md. Keep project statuses accurate.
export const email = 'davidwwe421@gmail.com';

export const flows = ['Compras', 'Ventas', 'Inventario', 'Sucursales'];

export const stats = [
  { value: '5 h', label: "por semana de carga manual ahorradas en Polkalina's" },
  { value: '200', label: 'productos controlados por el sistema' },
  { value: '4', label: 'flujos automatizados con agentes de IA' },
  { value: '4 s', label: 'por alumno para registrar asistencia con RFID' },
];

export const projects = [
  {
    name: "Polkalina's",
    problem: 'El stock, los gastos y la logística se cargaban a mano.', link: 'https://polkalinas.vercel.app/polkalinas',
    status: 'En uso, tienda publicada',
    summary: 'Sistema a medida que controla stock, gastos y logística de un comercio, con tienda online y agentes de IA.',
    result: '5 horas semanales menos de carga manual.',
    stack: 'Next.js · OpenCode · Gentle-AI',
  },
  {
    name: 'Veylo',
    problem: 'Si un local vende productos de muchos emprendedores, hay que conciliar a mano qué se vendió y de quién era.',
    status: 'En desarrollo, lanzamiento previsto para enero de 2027',
    summary: 'SaaS multiempresa para tiendas que venden productos de varios emprendedores.',
    result: 'Objetivo: cierre de caja sin conciliación manual.',
    stack: 'Next.js',
  },
  {
    name: 'Tickets Sanatorio San Roque',
    problem: 'Los pedidos a Sistemas y Mantenimiento llegaban por WhatsApp y era difícil seguirlos.',
    status: 'Finalizado y probado, no llegó a instalarse',
    summary: 'Sistema de tickets en tiempo real para reemplazar los pedidos por WhatsApp.',
    result: 'Un ticket nuevo pasó de verse en 60–120 s a 2 s.',
    stack: 'Next.js · PostgreSQL · Server-Sent Events',
  },
  {
    name: 'Terna',
    problem: 'Un torneo no puede frenarse porque se corte internet.',
    status: 'Proyecto de tesis, en desarrollo',
    summary: 'Plataforma offline-first para gestionar competencias de powerlifting y arbitrarlas con reglas IPF.',
    result: 'Prototipo presentado en noviembre de 2026.',
    stack: 'WebSockets · Server-Sent Events · Prisma · PostgreSQL',
  },
];

export const links = {
  github: 'https://github.com/davidelcastillo',
  linkedin: 'https://www.linkedin.com/in/davidelcastillo',
};

export const experience = [
  { when: 'Abril de 2026 – actualidad', role: 'Desarrollador Full Stack', place: "Polkalina's" },
  { when: 'Noviembre de 2026 – actualidad', role: 'Desarrollador · por ahora, en el desarrollo de Veylo', place: 'Arzium', link: 'https://arzium.com.ar/' },
  { when: 'Agosto – noviembre de 2026', role: 'Practicante del Área de Sistemas (Soporte e Infraestructura)', place: 'Sanatorio San Roque' },
];

export const technologies = [
  { group: 'Lenguajes', items: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'PHP'] },
  { group: 'Web y tiempo real', items: ['Next.js', 'React', 'Node.js', 'Tailwind CSS', 'APIs REST', 'WebSockets', 'Server-Sent Events'] },
  { group: 'Datos', items: ['PostgreSQL', 'SQL Server', 'MariaDB', 'Prisma ORM'] },
  { group: 'IA y automatización', items: ['LLMs', 'Arquitecturas multiagente', 'OpenCode', 'Gentle-AI', 'Claude Code', 'Spec-Driven Development'] },
  { group: 'Herramientas y métodos', items: ['Git', 'GitHub', 'Linux', 'Scrum', 'Scrumban'] },
];

export const recognitions = [
  'Beca POSCO para Universidades Globales 2026, otorgada a 5 estudiantes de UCASAL.',
  'Expositor en las Jornadas de I+D de UCASAL, 2025.',
  'Medalla "René Soto" como portador de bandera, Instituto General Güemes, 2021.',
  'Taekwondo: cinturón negro 2° Dan, primer puesto en un clasificatorio nacional y segundo en la Copa Salta La Linda.',
];
