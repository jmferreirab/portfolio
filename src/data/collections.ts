import type { Experience, Project } from './types';

export const experienceData: Experience[] = [
  {
    company: 'Teleperformance',
    startDate: new Date('2021-03-01'),
    endDate: new Date('2026-08-01'),
    technologies: [
      'Python',
      'JavaScript',
      'Django',
      'SQL Server',
      'Microsoft Graph',
      'Entra ID',
      'SSIS',
      'Azure AI',
      'C#',
    ],
    translations: {
      en: {
        role: 'Lead Software Developer',
        employmentType: 'Full-time',
        location: "Bogota, Colombia (Remote)",
        summary: 'Led the development and operation of a distributed system that orchestrated 2000+ automation flows for 5 years, while taking ownership of technical direction, change management, and system security.',
      },
      es: {
        role: 'Desarrollador de Software Lead',
        employmentType: 'Tiempo completo',
        location: "Bogotá, Colombia (Remoto)",
        summary: 'Lideré el desarrollo y la operación de un sistema distribuido que orquestaba 2000+ flujos de automatización por 5 años, asumiendo también la dirección técnica, gestión de cambios, y seguridad del sistema.',
      },
    },
  },
  {
    company: 'Teleperformance',
    startDate: new Date('2019-11-01'),
    endDate: new Date('2021-02-28'),
    
    technologies: [
      'SQL Server',
      'SSIS',
      'Power BI',
      'Python',
      'Excel',
      'VBA',
    ],
    translations: {
      en: {
        role: 'Data Analyst',
        employmentType: 'Full-time',
        location: 'Bogota, Colombia',
        summary: 'Built data, reporting, and automation solutions that leverage software development and analytics to drastically reduce human error in repetitive workflows.',
      },
      es: {
        role: 'Analista de Datos',
        employmentType: 'Tiempo completo',
        location: 'Bogotá, Colombia',
        summary: 'Desarrollé soluciones de datos, reportería y automatización que combinaron el desarrollo de software y la analítica para reducir drásticamente el error humano en flujos de trabajo repetitivos.',
      },
    },
  },
];

export const projectData: Project[] = [
  {
    technologies: [
      'Python',
      'Django',
      'JavaScript',
      'SQL Server',
      'Microsoft Graph',
      'Entra ID',
      'Distributed Systems',
    ],
    featured: true,
    translations: {
      en: {
        title: 'Distributed orchestration platform',
        summary: 'An orchestration platform managing 2000+ enterprise ETL pipelines',
        problem: 'Enterprise needed to orchestrate and monitor thousands of ETL pipelines across multiple VMs.',
        solution: 'Built a distributed orchestration platform that provides scheduling customization, monitoring, alerting, secret management, and integrations for dozens of data providers.',
        result: 'Successfully orchestrated 2000+ pipelines for 5+ years with 85%+ uptime, drastically reducing manual ETL workflows and setting an standard for automation efforts in the company.',
      },
      es: {
        title: 'Plataforma distribuida de orquestación',
        summary: 'Una plataforma de orquestación que gestiona más de 2000 pipelines de ETL',
        problem: 'La empresa necesitaba orquestar y monitorear miles de pipelines de ETL distribuidos en múltiples VMs.',
        solution: 'Construí una plataforma distribuida de orquestación que ofrece personalización de horarios, monitoreo, alertas, gestión de secretos e integraciones con docenas de proveedores de datos.',
        result: 'Se gestióno con éxito la orquestación de 2000+ pipelines durante 5+ años con disponibilidad de 85%+, reduciendo drásticamente los flujos de trabajo manuales de ETL y estableciendo un estándar para los esfuerzos de automatización en la empresa.',
      },
    },
  },
  {
    technologies: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'Redis',
      'Redis Streams',
      'Nginx',
      'Docker Compose',
      'Server-Sent Events',
    ],
    featured: true,
    translations: {
      en: {
        title: 'Event-driven link shortener',
        summary: 'A containerized link-shortening service with decoupled click analytics',
        problem: 'A link shortener needs to keep redirects responsive even when click analytics is unavailable, while collecting activity for near-real-time reporting.',
        solution: 'Built a Docker Compose application with separate FastAPI services for link management and analytics, an Nginx gateway, independent PostgreSQL databases, Redis caching, and Redis Streams for click events. The analytics service consumes events independently and exposes aggregate statistics and a live SSE feed.',
        result: 'The redirect path is decoupled from analytics: reporting can fall behind and process queued events without making redirects depend on the analytics service. PostgreSQL remains the source of truth for link records.',
      },
      es: {
        title: 'Acortador de enlaces orientado a eventos',
        summary: 'Un servicio de enlaces cortos en contenedores con analítica de clics desacoplada',
        problem: 'Un acortador de enlaces debe mantener las redirecciones disponibles incluso cuando la analítica de clics no lo está, mientras recopila actividad para generar reportes casi en tiempo real.',
        solution: 'Construí una aplicación con Docker Compose y servicios FastAPI separados para la gestión de enlaces y la analítica, un gateway Nginx, bases de datos PostgreSQL independientes, caché con Redis y eventos de clics mediante Redis Streams. El servicio de analítica consume los eventos de forma independiente y expone estadísticas agregadas y un flujo SSE en vivo.',
        result: 'La ruta de redirección está desacoplada de la analítica: los reportes pueden retrasarse y procesar eventos en cola sin hacer que las redirecciones dependan del servicio de analítica. PostgreSQL sigue siendo la fuente de verdad de los enlaces.',
      },
    },
  },
  {
    technologies: [
      'Python',
      'Apache Airflow',
      'PostgreSQL',
      'Docker Compose',
      'GTFS Realtime',
    ],
    featured: true,
    translations: {
      en: {
        title: 'TransMilenio real-time data pipeline',
        summary: 'An Airflow pipeline that ingests public vehicle-position feeds and derives operational metrics',
        problem: 'Explore how to turn an unreliable public GTFS-Realtime feed into queryable vehicle observations and route metrics without hiding feed outages or duplicate reports.',
        solution: 'Built a local Docker Compose environment with Airflow and PostgreSQL. A DAG scheduled every minute fetches and parses vehicle positions, records feed health and ingestion counts, and inserts deduplicated observations. An hourly DAG aggregates recent operational metrics and applies configurable data retention.',
        result: 'Feed failures are recorded as data instead of being hidden by repeated failed runs. Raw observations and hourly aggregates remain queryable in PostgreSQL.',
      },
      es: {
        title: 'Pipeline de datos en tiempo real de TransMilenio',
        summary: 'Un pipeline con Airflow que ingiere posiciones públicas de vehículos y calcula métricas operativas',
        problem: 'Explorar cómo convertir un feed público GTFS-Realtime poco confiable en observaciones de vehículos y métricas por ruta consultables, sin ocultar interrupciones ni duplicar reportes.',
        solution: 'Construí un entorno local con Docker Compose, Airflow y PostgreSQL. Un DAG que se ejecuta cada minuto obtiene y procesa posiciones de vehículos, registra el estado del feed y los conteos de ingestión, e inserta observaciones deduplicadas. Un DAG horario agrega métricas operativas recientes y aplica una política de retención configurable.',
        result: 'Las interrupciones del feed se registran como datos en lugar de ocultarse tras ejecuciones fallidas repetidas. Las observaciones originales y los agregados horarios se pueden consultar en PostgreSQL.',
      },
    },
  },
  {
    technologies: [
      'Astro',
      'TypeScript',
      'IndexedDB',
      'Service Workers',
      'File System Access API',
      'Vitest',
      'Playwright',
    ],
    featured: true,
    translations: {
      en: {
        title: 'Offline-capable media library',
        summary: 'A browser-based media library with playback, profiles, and viewing statistics',
        problem: 'Provide local media browsing, playback, viewing history, and per-profile statistics without requiring a self-hosted media server or uploading personal media.',
        solution: 'Built a browser-based application that indexes user-selected folders, plays media, tracks viewing sessions, and persists library metadata and history in IndexedDB. It also includes separate profiles, a service-worker-backed offline application shell, and a sample library.',
        result: 'Media files stay in their original folders while application data remains in browser storage. Offline behavior accounts for browser storage limits and the permissions required to access selected folders. The project includes unit tests, Playwright end-to-end coverage, and production/offline build checks.',
      },
      es: {
        title: 'Biblioteca multimedia con soporte sin conexión',
        summary: 'Una biblioteca multimedia en el navegador con reproducción, perfiles y estadísticas de visualización',
        problem: 'Ofrecer navegación de archivos multimedia locales, reproducción, historial y estadísticas por perfil sin requerir un servidor multimedia propio ni subir archivos personales.',
        solution: 'Construí una aplicación web que indexa carpetas seleccionadas por el usuario, reproduce archivos, registra sesiones de visualización y persiste los metadatos de la biblioteca y el historial en IndexedDB. También incluye perfiles separados, una interfaz disponible sin conexión mediante service worker y una biblioteca de muestra.',
        result: 'Los archivos multimedia permanecen en sus carpetas originales y los datos de la aplicación se guardan en el almacenamiento del navegador. El funcionamiento sin conexión contempla los límites de almacenamiento del navegador y los permisos necesarios para acceder a las carpetas seleccionadas. El proyecto incluye pruebas unitarias, pruebas end-to-end con Playwright y verificaciones de build y funcionamiento sin conexión.',
      },
    },
  },
];
