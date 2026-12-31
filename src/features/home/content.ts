// Contenido de la portada Blue Team / SOC Analyst. Edita aquí textos, proyectos y experiencia resumida.
const gh = "https://github.com/Medalcode/";

export const home = {
  es: {
    title: "Jonatthan Medalla | Blue Team & Ciberseguridad",
    description:
      "Ingeniero en Informática enfocado en ciberseguridad defensiva, análisis de incidentes, seguridad de redes y automatización.",
    nav: {
      overview: "Inicio",
      experience: "Experiencia",
      projects: "Proyectos",
      labs: "Laboratorios",
      skills: "Habilidades",
      certifications: "Certificaciones",
      contact: "Contacto",
      skip: "Saltar al contenido",
    },
    headline: ["Blue Team & Cybersecurity"],
    subheadline: "Detectar. Investigar. Automatizar.",
    role:
      "Ingeniero en Informática enfocado en ciberseguridad defensiva, análisis de incidentes, seguridad de redes y automatización de controles de seguridad.",
    lead:
      "Combino experiencia en telecomunicaciones, análisis técnico y desarrollo de software para construir soluciones orientadas a la detección, investigación y prevención de riesgos.",
    ctaProjects: "Ver proyectos",
    ctaCv: "Descargar CV",
    ctaContact: "Contactar",
    availableLabel: "Disponible para oportunidades Blue Team y SOC",
    locationLabel: "Santiago, Chile",
    tags: ["Blue Team", "SOC", "Incident Response", "Security Automation"],
    focusTitle: "Áreas de especialización",
    focusAreas: [
      {
        title: "SECURITY MONITORING",
        items: [
          "Análisis de eventos",
          "Revisión de logs",
          "Identificación de anomalías",
          "Triage inicial",
        ],
      },
      {
        title: "INCIDENT RESPONSE",
        items: [
          "Investigación de incidentes",
          "Análisis de evidencias",
          "Clasificación y priorización",
          "Documentación técnica",
        ],
      },
      {
        title: "NETWORK SECURITY",
        items: [
          "TCP/IP",
          "DNS",
          "Análisis de tráfico",
          "Auditoría de configuraciones",
          "Segmentación y controles de red",
        ],
      },
      {
        title: "SECURITY AUTOMATION",
        items: [
          "Python",
          "FastAPI",
          "Automatización de controles",
          "Integración de herramientas",
          "Procesamiento de evidencias",
        ],
      },
    ],
    expTitle: "Experiencia profesional",
    projTitle: "Proyectos",
    projNote:
      "Proyectos de GitHub con código abierto en seguridad, automatización y análisis.",
    code: "Ver código",
    more: "Otros trabajos",
    projects: [
      {
        name: "SecureCode",
        tag: "Application Security / DevSecOps / Security Automation",
        text: "Plataforma para automatizar la evaluación determinista de controles de seguridad en repositorios GitHub, generando resultados verificables, evidencia y trazabilidad.",
        stack: "Python, FastAPI, React, TypeScript, SQLite, PostgreSQL, GitHub API, Docker",
        url: gh + "SecureCode",
      },
      {
        name: "NetOpsToolkit",
        tag: "Network Security / Network Automation",
        text: "Toolkit para analizar configuraciones de red, subredes, ACL y registros DNS, con potencial de evolución hacia auditoría de seguridad de infraestructura.",
        stack: "Python, Socket, Subprocess, Linux Networking",
        url: gh + "NetOpsToolkit",
      },
      {
        name: "CodeAgent",
        tag: "Security Automation / AI Agents / Developer Tooling",
        text: "Entorno local para ejecutar y supervisar agentes de IA sobre repositorios de código, mediante un pipeline de planificación, exploración, ejecución, verificación y crítica.",
        stack: "Python, Ollama",
        url: gh + "CodeAgent",
      },
      {
        name: "FraudSense",
        tag: "Machine Learning / Fraud Detection",
        text: "Proyecto de análisis de riesgo de fraude mediante modelos de Machine Learning, con explicabilidad de resultados.",
        stack: "XGBoost, SHAP, FastAPI, Streamlit",
        url: gh + "FraudSense",
      },
    ],
    labsTitle: "Laboratorios y prácticas",
    labsNote: "Roadmap de aprendizaje en herramientas y prácticas de seguridad. Los laboratorios completados se documentarán con evidencias y hallazgos.",
    labs: [
      {
        title: "Linux / Parrot OS",
        status: "Currently exploring",
        note: "Prácticas de hardening, análisis de logs de autenticación y configuración de sistemas.",
      },
      {
        title: "Wireshark",
        status: "Currently exploring",
        note: "Análisis de tráfico de red, captura de paquetes y detección de anomalías en protocolos.",
      },
      {
        title: "Windows Event Logs",
        status: "Planned lab",
        note: "Análisis de logs de Windows para detección de eventos de seguridad y correlación de indicadores.",
      },
      {
        title: "SIEM / Wazuh",
        status: "Learning roadmap",
        note: "Implementación de SIEM para centralización de logs, correlación de eventos y alertas de seguridad.",
      },
      {
        title: "Microsoft Sentinel",
        status: "Learning roadmap",
        note: "Plataforma de cloud-native SIEM y SOAR para prevención de amenazas y respuesta a incidentes.",
      },
      {
        title: "MITRE ATT&CK",
        status: "Learning roadmap",
        note: "Mapeo de tácticas y técnicas de adversarios para enriquecer la detección y respuesta.",
      },
      {
        title: "IOC Analysis",
        status: "Learning roadmap",
        note: "Análisis de Indicadores de Compromiso (IOCs) para investigación de incidentes.",
      },
      {
        title: "Incident Triage",
        status: "Learning roadmap",
        note: "Procedimientos de triage inicial, clasificación y priorización de incidentes de seguridad.",
      },
    ],
    skillsTitle: "Habilidades y formación",
    skills: [
      ["NETWORKING", "TCP/IP, DNS, HTTP/HTTPS, Subnetting, Network troubleshooting, Network configuration analysis"],
      ["OPERATING SYSTEMS", "Linux, Parrot OS, Windows, Command line"],
      ["SECURITY", "Defensive security, Security controls, Incident analysis, Security monitoring, Vulnerability awareness, Log analysis"],
      ["DEVELOPMENT", "Python, FastAPI, TypeScript, React, Git, REST APIs"],
      ["AUTOMATION", "Power Automate, Python automation, API integration, Workflow automation"],
      ["DATA", "SQL, Power BI, Data modelling, Data analysis"],
    ],
    education: [
      ["Ingeniería en Informática", "INACAP, 2023 a 2026. Titulado"],
      ["Analista Programador", "INACAP, 2023 a 2024"],
      ["Técnico de Nivel Medio en Telecomunicaciones", "Liceo Industrial Hardware, 1999 a 2002"],
    ],
    certsTitle: "Certificaciones destacadas",
    certs: [
      "Analysis and Visualization of Data with Power BI, Microsoft (2026)",
      "Google Cloud Essentials, Google (2026)",
      "AWS Cloud Quest: Generative AI Practitioner (2025)",
      "AWS Cloud Quest: Cloud Practitioner (2025)",
    ],
    contactTitle: "¿Buscas un analista de seguridad defensiva?",
    contactText:
      "Estoy disponible para roles de SOC Analyst, Blue Team Analyst, Security Monitoring y Automatización de Seguridad en Santiago o en remoto.",
    form: {
      name: "Nombre",
      email: "Correo",
      message: "Mensaje",
      send: "Enviar mensaje",
      sending: "Enviando…",
      ok: "Mensaje enviado. Te responderé pronto.",
      error: "No se pudo enviar. Escríbeme directamente a ",
    },
  },
  en: {
    title: "Jonatthan Medalla | Blue Team & Cybersecurity",
    description:
      "Computer Engineer focused on defensive cybersecurity, incident analysis, network security and security automation.",
    nav: {
      overview: "Inicio",
      experience: "Experience",
      projects: "Projects",
      labs: "Labs",
      skills: "Skills",
      certifications: "Certifications",
      contact: "Contact",
      skip: "Skip to content",
    },
    headline: ["Blue Team & Cybersecurity"],
    subheadline: "Detect. Investigate. Automate.",
    role:
      "Computer Engineer focused on defensive cybersecurity, incident analysis, network security and security automation.",
    lead:
      "I combine telecommunications experience, technical troubleshooting and software development to build solutions focused on security monitoring, investigation and risk prevention.",
    ctaProjects: "View Projects",
    ctaCv: "Download CV",
    ctaContact: "Contact",
    availableLabel: "Available for Blue Team and SOC roles",
    locationLabel: "Santiago, Chile",
    tags: ["Blue Team", "SOC", "Incident Response", "Security Automation"],
    focusTitle: "Areas of specialization",
    focusAreas: [
      {
        title: "SECURITY MONITORING",
        items: [
          "Event analysis",
          "Log review",
          "Anomaly identification",
          "Initial triage",
        ],
      },
      {
        title: "INCIDENT RESPONSE",
        items: [
          "Incident investigation",
          "Evidence analysis",
          "Classification and prioritization",
          "Technical documentation",
        ],
      },
      {
        title: "NETWORK SECURITY",
        items: [
          "TCP/IP",
          "DNS",
          "Traffic analysis",
          "Configuration auditing",
          "Network segmentation and controls",
        ],
      },
      {
        title: "SECURITY AUTOMATION",
        items: [
          "Python",
          "FastAPI",
          "Controls automation",
          "Tool integration",
          "Evidence processing",
        ],
      },
    ],
    expTitle: "Professional experience",
    projTitle: "Projects",
    projNote:
      "GitHub projects with open code in security, automation and analysis.",
    code: "View code",
    more: "Other work",
    projects: [
      {
        name: "SecureCode",
        tag: "Application Security / DevSecOps / Security Automation",
        text: "Platform to automate deterministic security controls evaluation on GitHub repositories, generating verifiable results, evidence and traceability.",
        stack: "Python, FastAPI, React, TypeScript, SQLite, PostgreSQL, GitHub API, Docker",
        url: gh + "SecureCode",
      },
      {
        name: "NetOpsToolkit",
        tag: "Network Security / Network Automation",
        text: "Toolkit to analyze network configurations, subnets, ACL and DNS records, with potential to evolve toward infrastructure security auditing.",
        stack: "Python, Socket, Subprocess, Linux Networking",
        url: gh + "NetOpsToolkit",
      },
      {
        name: "CodeAgent",
        tag: "Security Automation / AI Agents / Developer Tooling",
        text: "Local environment to run and supervise AI agents on code repositories, using a pipeline of planning, exploration, execution, verification and critique.",
        stack: "Python, Ollama",
        url: gh + "CodeAgent",
      },
      {
        name: "FraudSense",
        tag: "Machine Learning / Fraud Detection",
        text: "Fraud risk analysis project using Machine Learning models, with explainability of results.",
        stack: "XGBoost, SHAP, FastAPI, Streamlit",
        url: gh + "FraudSense",
      },
    ],
    labsTitle: "Labs and practices",
    labsNote: "Learning roadmap for security tools and practices. Completed labs will be documented with evidence and findings.",
    labs: [
      {
        title: "Linux / Parrot OS",
        status: "Currently exploring",
        note: "Hardening practices, authentication logs analysis and system configuration.",
      },
      {
        title: "Wireshark",
        status: "Currently exploring",
        note: "Network traffic analysis, packet capture and protocol anomaly detection.",
      },
      {
        title: "Windows Event Logs",
        status: "Planned lab",
        note: "Windows logs analysis for security event detection and indicator correlation.",
      },
      {
        title: "SIEM / Wazuh",
        status: "Learning roadmap",
        note: "SIEM implementation for log centralization, event correlation and security alerts.",
      },
      {
        title: "Microsoft Sentinel",
        status: "Learning roadmap",
        note: "Cloud-native SIEM and SOAR platform for threat prevention and incident response.",
      },
      {
        title: "MITRE ATT&CK",
        status: "Learning roadmap",
        note: "Mapping adversary tactics and techniques to enhance detection and response.",
      },
      {
        title: "IOC Analysis",
        status: "Learning roadmap",
        note: "Indicators of Compromise (IOCs) analysis for incident investigation.",
      },
      {
        title: "Incident Triage",
        status: "Learning roadmap",
        note: "Initial triage procedures, classification and prioritization of security incidents.",
      },
    ],
    skillsTitle: "Skills and education",
    skills: [
      ["NETWORKING", "TCP/IP, DNS, HTTP/HTTPS, Subnetting, Network troubleshooting, Network configuration analysis"],
      ["OPERATING SYSTEMS", "Linux, Parrot OS, Windows, Command line"],
      ["SECURITY", "Defensive security, Security controls, Incident analysis, Security monitoring, Vulnerability awareness, Log analysis"],
      ["DEVELOPMENT", "Python, FastAPI, TypeScript, React, Git, REST APIs"],
      ["AUTOMATION", "Power Automate, Python automation, API integration, Workflow automation"],
      ["DATA", "SQL, Power BI, Data modelling, Data analysis"],
    ],
    education: [
      ["Computer Engineering degree", "INACAP, 2023 to 2026"],
      ["Programmer Analyst", "INACAP, 2023 to 2024"],
      ["Telecommunications Technician", "Liceo Industrial Hardware, 1999 to 2002"],
    ],
    certsTitle: "Selected certifications",
    certs: [
      "Analysis and Visualization of Data with Power BI, Microsoft (2026)",
      "Google Cloud Essentials, Google (2026)",
      "AWS Cloud Quest: Generative AI Practitioner (2025)",
      "AWS Cloud Quest: Cloud Practitioner (2025)",
    ],
    contactTitle: "Looking for a defensive security analyst?",
    contactText:
      "I am available for SOC Analyst, Blue Team Analyst, Security Monitoring and Security Automation roles in Santiago or remote.",
    form: {
      name: "Name",
      email: "Email",
      message: "Message",
      send: "Send message",
      sending: "Sending…",
      ok: "Message sent. I will reply soon.",
      error: "It could not be sent. Email me directly at ",
    },
  },
};