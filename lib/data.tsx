import type { IconType } from "react-icons";
import { SiN8N, SiClaude, SiGithubcopilot, SiOpenaigym, SiGooglegemini, SiGooglecloud, SiPostgresql, SiRedis, SiMongodb, SiNodedotjs, SiPython, SiFastapi, SiReact, SiNextdotjs, SiTypescript, SiPhp, SiDocker, SiPodman, SiGitlab } from "react-icons/si";
import { FaDatabase, FaChartBar, FaAws, FaShieldAlt, FaCheckDouble, FaProjectDiagram, FaTasks } from "react-icons/fa";
import { TbBrandAzure } from "react-icons/tb";
import { GrOracle } from "react-icons/gr";
import { IoLogoTableau, IoLogoVercel} from "react-icons/io5";

export type Tool = { name: string; icon: IconType; color: string };
export const toolGroups: { title: string; tools: Tool[] }[] = [
  {
    title: "Automatización e IA", tools: [
      { name: "n8n", icon: SiN8N, color: "#ea4b71" },
      { name: "Claude Code", icon: SiClaude, color: "#d97757" },
      { name: "Copilot", icon: SiGithubcopilot, color: "#8957e5" },
      { name: "ChatGPT", icon: SiOpenaigym, color: "#10a37f" },
      { name: "Gemini", icon: SiGooglegemini, color: "#8e75ff" }]
  },
  {
    title: "Datos y BI", tools: [
      { name: "Tableau", icon: IoLogoTableau, color: "#5b8def" },
      { name: "Power BI", icon: FaChartBar, color: "#f2c811" },
      { name: "Oracle EBS", icon: GrOracle, color: "#f80000" },
      { name: "PL/SQL", icon: FaDatabase, color: "#e4572e" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4a90c2" },
      { name: "Redis", icon: SiRedis, color: "#ff4438" },
      { name: "MongoDB", icon: SiMongodb, color: "#47a248" }]
  },
  {
    title: "Desarrollo", tools: [
      { name: "Node.js", icon: SiNodedotjs, color: "#5fa04e" },
      { name: "Python", icon: SiPython, color: "#4b8bbe" },
      { name: "FastAPI", icon: SiFastapi, color: "#009688" },
      { name: "React", icon: SiReact, color: "#61dafb" },
      { name: "Next.js", icon: SiNextdotjs, color: "currentColor" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178c6" },
      { name: "PHP 8", icon: SiPhp, color: "#8892bf" }]
  },
  {
    title: "Infraestructura", tools: [
      { name: "Docker", icon: SiDocker, color: "#2496ed" },
      { name: "Podman", icon: SiPodman, color: "#a35cd1" },
      { name: "Vercel", icon: IoLogoVercel, color: "#ffffff" }, 
      { name: "GitLab CI/CD", icon: SiGitlab, color: "#fc6d26" }]
  },
  {
    title: "Cloud", tools: [
      { name: "AWS", icon: FaAws, color: "#2496ed" },
      { name: "GCP", icon: SiGooglecloud, color: "#a35cd1" },
      { name: "Azure", icon: TbBrandAzure, color: "#fc6d26" }]
  },
  {
    title: "Calidad y seguridad", tools: [
      { name: "ISO 27001", icon: FaShieldAlt, color: "#3fb8af" },
      { name: "Calidad de datos (DAMA)", icon: FaCheckDouble, color: "#8892bf" },
      { name: "BPMN 2.0", icon: FaProjectDiagram, color: "#e4572e" },
      { name: "Scrum / Kanban", icon: FaTasks, color: "#f3c440" }]
  },
];
export const certs = ["Oracle PL/SQL Avanzado", "PostgreSQL", "ISO 27001 y Desarrollo de Software Seguro", "Node.js 2025: APIs RESTful", "Docker OCI con Podman",
  "Tableau Public Specialist", "CertiProf BI Foundation (BIFPC)", "Scrum, Kanban y JIRA,", "Salesforce para administradores esencial", "Curso completo de Claude",
  "Comunicación Efectiva Potencia tus Habilidades Clave", "Gestiona tu proyecto con JIRA y SCRUM desde cero", "Inteligencia Artificial para Negocios",
  "SQL de cero Tu guía práctica con PostgreSQL"];
export const projects = [
  { t: "Migración e integración ERP", d: "Modernización de intranet legacy a PHP 8 y CodeIgniter 4 integrada con Oracle EBS, mejorando mantenibilidad, seguridad y despliegue continuo.", tags: ["Oracle EBS", "PL/SQL", "React", "GitLab"] },
  { t: "Integración Oracle EBS ↔ CSB System", d: "Integración bidireccional vía PL/SQL y programas concurrentes, junto a levantamiento de requerimientos y modelamiento BPMN 2.0.", tags: ["Oracle EBS", "PL/SQL", "BPMN 2.0", "CSB System", "GitLab"], },
  { t: "Catálogo con caché Redis", d: "API de catálogo con estrategia cache-aside en Redis y respaldo en PostgreSQL para reducir la latencia y la carga en la base de datos.", tags: ["Node.js", "Redis", "PostgreSQL"] },
  { t: "Alertas de precios en tiempo real", d: "Motor de monitoreo en tiempo real que detecta desviaciones de precios frente al promedio de su categoría y dispara alertas automáticas.", tags: ["Redis", "Alertas"] },
  { t: "API de cuentas de crédito", d: "Transacciones atómicas para gestionar cuentas bancarias.", tags: ["Node.js", "Express", "MongoDB"] },
  { t: "Radar TI - Dashboard de Riesgos", d: "Plataforma en desarrollo para centralizar, evaluar y monitorear riesgos tecnológicos y alertas operativas.", tags: ["En desarrollo", "Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Docker"]  },
];
export type Role = { title: string; period: string; bullets: string[]; tags?: string[] };
export type Job = { company: string; place: string; period: string; roles: Role[] };

export const jobs: Job[] = [
  /**{
    company: "Proyectos independientes",
    place: "Santiago · Remoto",
    period: "abr. 2026 – presente",
    roles: [
      {
        title: "Desarrollador Full Stack",
        period: "abr. 2026 – presente",
        bullets: [
          "Below Climb, app móvil de comunidad para escalada, y BetaMat, red social con gamificación.",
          "APIs REST con Node.js, FastAPI, PostgreSQL, Redis y MongoDB.",
          "Chequeo ATS: compara un CV en PDF con una oferta, todo en el navegador.",
        ],
        tags: ["React Native", "Next.js", "Node.js", "FastAPI", "APIS", "Redis", "Vibe Coding", "Claude Code", "OpenAI"],
      },
    ],
  }, */
  {
    company: "PF Alimentos",
    place: "Talca · Presencial",
    period: "ene. 2024 – mar. 2026",
    roles: [
      {
        title: "Ingeniero de Sistemas Junior",
        period: "mar. 2024 – mar. 2026",
        bullets: [
          "Tech Lead, junto a practicantes, de la migración de la intranet corporativa desde ASP, Java y CodeIgniter 3 a PHP 8 y CodeIgniter 4, con módulos nuevos en React y Node.js.",
          "Participé con AgileSoft en el levantamiento de requerimientos y diseño de arquitectura. Apliqué mejora continua en dashboards y procesos de despliegue para reducir riesgos tecnológicos, abordando vulnerabilidades de sistemas heredados y el retiro de 3 servidores Windows Server 2003. Incorporé Git/GitLab, CI/CD, Docker y Podman.",
          "Modernicé 3 servidores y di de baja Windows Server 2003 por vulnerabilidades. Implementé Git/GitLab, pipelines CI/CD, Docker, Podman y pruebas unitarias y de integración.",
          "Desarrollé packages, procedimientos y funciones PL/SQL para la interoperabilidad bidireccional entre Oracle EBS y CSB System, con programas concurrentes y coordinación técnica con CSB System.",
          "Modelamiento de procesos BPMN 2.0 y optimización de consultas SQL, PL/SQL y formularios Oracle Forms para RR. HH., Comercial, Industrial y Finanzas.",
          "Automaticé el diagnóstico y monitoreo de incidencias con SQL, Bash y alertas por correo: de ~1 hora a entre 1 y 15 minutos.",
          "Parte del equipo de la certificación ISO/IEC 27001: capacitaciones, documentación y controles de seguridad.",
        ],
        tags: ["Oracle EBS", "PL/SQL", "PHP 8", "React", "Docker", "GitLab CI/CD", "BPMN", "ISO 27001"],
      },
      {
        title: "Ingeniero de Sistemas Trainee",
        period: "ene. 2024 – feb. 2024",
        bullets: ["Inicié como Tech Lead de la migración de la intranet hacia PHP 8 y CodeIgniter 4."],
        tags: ["SQL", "PHP 8", "CI4", "EXCEL", "GitLab CI/CD", "Scrum"],
      },
    ],
  },
  {
    company: "Universidad de Talca",
    place: "Talca · Híbrido",
    period: "2021 – 2023",
    roles: [
      {
        title: "Alumno tesista",
        period: "ene. 2023 – dic. 2023",
        bullets: [
          "Tesis de interoperabilidad: integración de la Ficha de Salud del Estudiante entre clínicas universitarias y Bienestar Estudiantil, con procesos BPMN (Bizagi, Camunda) y API REST en Spring Boot basada en HL7 FHIR.",
        ],
        tags: ["Spring Boot", "HL7 FHIR", "BPMN"],
      },
      {
        title: "Ayudante de Cátedra y Laboratorio",
        period: "mar. 2021 – dic. 2023",
        bullets: [
          "Guié a +30 estudiantes por semestre en laboratorios de Desarrollo Web (Docker, Git, PHP/CodeIgniter 4, Nginx), con evaluaciones docentes sobre 90%.",
          "Apoyé cátedras de Gestión de Proyectos, Procesos de Negocios, Implementación Estrategica, Marketing Digital, CMI, KPIs y UI/UX: principios Gestalt, heurísticas de Nielsen y wireframing.",
        ],
        tags: ["Docker", "PHP", "PostgreSQL", "BPMN", "CI4", "Power BI", "EXCEL", "Nginx", "UI/UX", "CMI"],
      },
      {
        title: "Asesor de contenidos · Developer Student Clubs",
        period: "ago. 2021 – dic. 2021",
        bullets: ["Asesor de contenidos del programa de Google que imparte la universidad, con cursos sobre las herramientas de Google para la comunidad."],
        tags: ["Google Cloud Platform", "Google Drive", " Google Sheep", "Google Colab", "GitLab CI/CD"],
      },
    ],
  },
];

export const others = [
  { title: "Desarrollador web", org: "Postgrados FEN, Universidad de Talca", period: "ene. – may. 2023", text: "Desplegué infraestructura para campañas de mailing masivo y captación de leads, aumentando la conversión de postulantes a postgrado." },
  { title: "Consultoria de Infraestructura TI y ERP", org: "Agrícola Tenquelen S.A.", period: "ene. – mar. 2022", text: "Implementé el ERP open source Dolibarr para gestión de pallets, con servidor Ubuntu Server y Nginx desde cero." },
  { title: "Consultor TI y desarrollador web", org: "FQ Doors & Hardware · EE. UU.", period: "ene. – mar. 2020", text: "Rediseñé el sitio corporativo y ejecuté consultoría de marketing digital en inglés para el mercado estadounidense." },
  { title: "Implementación de software de licitaciones", org: "Gi3 Gestión de Ingeniería 3D", period: "abr. – nov. 2018", text: "Modelo de base de datos, interfaces UI/UX y módulo de licitaciones en C# que automatiza la gestión de ofertas y documentos." },
  { title: "Consultoria de Marketing Digital", org: "Taichi Linaje Sun", period: "feb. – mar. 2021", text: "Estudio de mercado y estrategia digital basada en análisis de audiencia, logrando incrementar la captación de usuarios en redes sociales." },
];