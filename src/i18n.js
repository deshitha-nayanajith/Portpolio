import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// English Translations
const translationEN = {
  // Navbar
  "nav.about": "About",
  "nav.skills": "Skills",
  "nav.experience": "Experience",
  "nav.projects": "Projects",
  "nav.certifications": "Certifications",
  "nav.contact": "Contact",

  // Hero
  "hero.status": "Open to Software Engineering Opportunities",
  "hero.greeting": "Hi, my name is",
  "hero.role1": "Full-Stack Software Engineer",
  "hero.role2": ".NET, C# & React Specialist",
  "hero.role3": "REST API & Database Architect",
  "hero.description": "BSc (Hons) Information Technology graduate (SLIIT) with hands-on full-stack software engineering experience across two enterprise internships. Skilled in .NET, C#, React, Entity Framework, LINQ, and relational databases (Oracle, MS SQL, MySQL).",
  "hero.viewWork": "View My Work",
  "hero.downloadCV": "Download CV",

  // About
  "about.eyebrow": "// 01. Profile",
  "about.title": "About Me",
  "about.bio1": "Hi! I'm <strong>Deshitha Nayanajith</strong>, a BSc (Hons) Information Technology graduate from SLIIT with hands-on full-stack software engineering experience across two enterprise internships.",
  "about.bio2": "I specialize in <strong>.NET technologies, C#, Entity Framework, LINQ, React</strong>, and relational databases (<strong>MS SQL Server, MySQL, Oracle PL/SQL</strong>) — designing REST/JSON web services and integrating clean front-end interfaces with reliable back-end systems.",
  "about.bio3": "I thrive in Agile/Scrum environments, value peer code reviews and clean OOP architecture, and actively leverage modern AI-assisted development workflows to deliver dependable software faster.",
  "about.highlight1.title": "Full-Stack Engineering",
  "about.highlight1.desc": "Building end-to-end enterprise web and mobile applications using .NET, React, Spring Boot, and REST/JSON services.",
  "about.highlight2.title": "Database & API Design",
  "about.highlight2.desc": "Engineering optimized Oracle PL/SQL, MS SQL, and MySQL schemas, stored procedures, and scalable backend pipelines.",
  "about.highlight3.title": "Agile & Clean Architecture",
  "about.highlight3.desc": "Delivering maintainable, well-tested software in Agile/Scrum teams with peer code reviews and OOP best practices.",

  // Stats
  "stats.experience": "Enterprise Internships",
  "stats.projects": "Projects Delivered",
  "stats.certifications": "Verified Certifications",
  "stats.technologies": "Core Technologies",

  // Skills
  "skills.eyebrow": "// 02. Tech Stack",
  "skills.title": "Technical Skills",
  "skills.subtitle": "Technologies, databases, and engineering tools used across enterprise internships and full-stack projects.",
  "skills.filterAll": "All",

  // Experience & Education
  "experience.eyebrow": "// 03. Career & Education",
  "experience.title": "Experience & Education",
  "experience.workTitle": "Professional Experience",
  "experience.educationTitle": "Education",
  "experience.work1.role": "Software Engineering Intern",
  "experience.work1.company": "Navitsa Technologies (Pvt) Ltd",
  "experience.work1.period": "2025 – 2026",
  "experience.work1.desc1": "Developed and fine-tuned SQL stored procedures for efficient data retrieval and rapid data processing pipelines.",
  "experience.work1.desc2": "Programmed dynamic reporting systems using C# and .NET technologies to deliver clear data visualizations for stakeholders.",
  "experience.work1.desc3": "Contributed across the full stack, building and maintaining scalable features for corporate web applications.",
  "experience.work1.desc4": "Analyzed business requirements alongside Agile development teams to design, scale, and test software solutions.",
  "experience.work1.desc5": "Gained practical exposure to modern database management, system design principles, and application testing.",

  "experience.work2.role": "Software Engineering Intern",
  "experience.work2.company": "Colombo Stock Exchange — Colombo, Sri Lanka",
  "experience.work2.period": "2024 – 2025",
  "experience.work2.desc1": "Analyzed business requirements and designed, developed, and deployed ASP.NET web applications supporting core financial stock exchange operations.",
  "experience.work2.desc2": "Designed and managed scalable Oracle database tables and views, and engineered PL/SQL stored procedures that drastically reduced data processing times.",
  "experience.work2.desc3": "Built a full-stack course registration and administration portal (ASP.NET) with automated email notifications, Excel exports, and approval workflows.",
  "experience.work2.desc4": "Designed and deployed a RESTful API (OASYS) using Oracle-based analytics to compute and rank broker turnovers in real time.",
  "experience.work2.desc5": "Modelled complex Oracle database tables and built secure user interfaces for investor approvals, trade matching, and live transaction monitoring (ECONNECT/CDS Perpetual Bond Module).",
  "experience.work2.desc6": "Maintained existing codebases and participated in peer code reviews to ensure reliability and quality.",

  "experience.edu1.degree": "BSc (Hons) in Information Technology",
  "experience.edu1.institution": "Sri Lanka Institute of Information Technology (SLIIT)",
  "experience.edu1.period": "2022 – 2026",
  "experience.edu1.desc1": "Comprehensive undergraduate degree focusing on software engineering, enterprise database management, and modern web/mobile development.",
  "experience.edu1.desc2": "Completed core coursework in Data Structures, Algorithms, Object-Oriented Programming, and Full-Stack Application Development.",
  "experience.edu1.desc3": "Collaborated on team-based Agile software projects simulating real-world enterprise architectures.",
  "experience.edu1.desc4": "Completed AI/ML (Stage-01) certification alongside core software engineering studies.",

  "experience.edu2.degree": "G.C.E. Advanced Level — Engineering Technology",
  "experience.edu2.institution": "B/Diyathalawa M.M.V",
  "experience.edu2.period": "2019",
  "experience.edu2.desc1": "Completed Advanced Level studies in the Engineering Technology stream, building a strong analytical and problem-solving foundation.",

  // Projects
  "projects.eyebrow": "// 04. Selected Work",
  "projects.title": "Featured Projects",
  "projects.filter.all": "All",
  "projects.filter.web": "Web",
  "projects.filter.mobile": "Mobile",
  "projects.filter.desktop": "Desktop",
  "projects.viewDetails": "Details",

  "projects.project1.title": "Vasantha Iron Works POS",
  "projects.project1.desc": "A modern, responsive web-based POS & Business Management System featuring a real-time dashboard with revenue charts & stock alerts, full customer/invoice/quotation/inventory management, role-based auth (Admin/Staff), PDF generation, and Dockerised deployment.",
  "projects.project1.feat1": "Real-time interactive dashboard with sales & stock analytics charts.",
  "projects.project1.feat2": "Full CRUD management for customers, invoices, quotations, and stock inventory.",
  "projects.project1.feat3": "Granular role-based access control (Admin/Staff) and session management.",
  "projects.project1.feat4": "Dynamic PDF invoice & quotation generator directly in the browser.",
  "projects.project1.challenge": "Processing high-volume sales transactions and updating inventory in real-time without database deadlock or inconsistency.",
  "projects.project1.solution": "Implemented ACID-compliant transactions in Express/MySQL backend with custom database triggers and row-level locking.",

  "projects.project2.title": "CocoShield",
  "projects.project2.desc": "An AI-powered mobile app for early coconut crop disease detection—especially Lethal Yellowing Disease—integrating GPS tracking, live weather APIs, bilingual NLP input (Sinhala/English), disease maps, and expert messaging.",
  "projects.project2.feat1": "AI image processing to diagnose Lethal Yellowing Disease in coconuts.",
  "projects.project2.feat2": "GPS disease tracking and live weather API integration for regional monitoring.",
  "projects.project2.feat3": "Bilingual NLP search input supporting Sinhala and English queries.",
  "projects.project2.feat4": "Secure messaging rooms linking farmers with local agricultural officers.",
  "projects.project2.challenge": "Ensuring the AI model could make accurate predictions in varying outdoor light settings and orientations.",
  "projects.project2.solution": "Applied intensive data augmentation (brightness, rotation, zoom) to train the CNN model, achieving a robust 92% validation accuracy.",

  "projects.project3.title": "CSE-Trade-Plus",
  "projects.project3.desc": "A full-stack Colombo Stock Exchange (CSE) trading insights platform featuring a Spring Boot backend and Vite React frontend. Provides real-time stock highlights, sentiment indicators, automated buy/sell recommendations, and intraday forecasting charts.",
  "projects.project3.feat1": "Real-time tracking of CSE stock tickers and market cap movements.",
  "projects.project3.feat2": "Algorithmic buy/sell recommendation engine based on moving averages.",
  "projects.project3.feat3": "News sentiment analyzer indicating positive, negative, or neutral stock outlooks.",
  "projects.project3.feat4": "Interactive intraday stock value forecasting charts.",
  "projects.project3.challenge": "Aggregating stock values and financial news from multiple sources efficiently without hitting API rate limits.",
  "projects.project3.solution": "Designed a caching layer in Spring Boot to store stock telemetry, reducing external API hits significantly.",

  "projects.project4.title": "University Management System",
  "projects.project4.desc": "Engineered a desktop management system using C# and .NET with full CRUD functionality on a MySQL relational database, applying OOP principles for an intuitive UI/UX.",
  "projects.project4.feat1": "Full CRUD management for students, courses, enrollments, and academic records.",
  "projects.project4.feat2": "Normalized MySQL relational database schema with parameterized queries.",
  "projects.project4.feat3": "Modular object-oriented C# / .NET architecture built in Visual Studio.",
  "projects.project4.feat4": "Clean desktop UI with validation and structured search/filtering.",
  "projects.project4.challenge": "Maintaining clean separation between UI forms and relational database access logic.",
  "projects.project4.solution": "Applied layered OOP design patterns with dedicated data access classes and strongly typed models.",

  "projects.project5.title": "Fitness Web Application",
  "projects.project5.desc": "Built a secure RESTful web platform with Spring Boot and MongoDB featuring user authentication, workout planning, and progress logging using MVC architecture.",
  "projects.project5.feat1": "Secure user authentication and role-based session handling.",
  "projects.project5.feat2": "Personalized workout plan creation and exercise scheduling.",
  "projects.project5.feat3": "Daily fitness progress logging and historical tracking.",
  "projects.project5.feat4": "RESTful Spring Boot API backed by flexible MongoDB document schemas.",
  "projects.project5.challenge": "Modeling variable workout routines and nested exercise logs cleanly for fast retrieval.",
  "projects.project5.solution": "Leveraged MongoDB embedded documents paired with clean Spring Boot MVC controllers and service layers.",

  "projects.project6.title": "Virtual Dress Room",
  "projects.project6.desc": "Built an Augmented Reality (AR) e-commerce mobile app with React Native and a cloud-hosted Firebase backend enabling real-time virtual try-on experiences.",
  "projects.project6.feat1": "Real-time Augmented Reality garment overlay and virtual try-on preview.",
  "projects.project6.feat2": "Cloud-hosted Firebase authentication, catalog storage, and real-time sync.",
  "projects.project6.feat3": "Cross-platform mobile shopping experience built with React Native.",
  "projects.project6.feat4": "Responsive item selection, sizing previews, and wishlist management.",
  "projects.project6.challenge": "Keeping AR preview rendering responsive while syncing product assets from the cloud.",
  "projects.project6.solution": "Preloaded lightweight overlay textures and cached catalog metadata via Firebase.",

  "projects.modal.features": "Key Features",
  "projects.modal.challenges": "Challenges & Solutions",
  "projects.modal.challenge": "Challenge:",
  "projects.modal.solution": "Solution:",
  "projects.modal.code": "View Code",
  "projects.modal.demo": "Live Demo",
  "projects.modal.close": "Close Details",

  // Certifications
  "certifications.eyebrow": "// 05. Credentials",
  "certifications.title": "Certifications",
  "certifications.cert1.title": "AWS Academy Graduate – Cloud Foundations",
  "certifications.cert1.issuer": "AWS Academy",
  "certifications.cert2.title": "Certificate in .NET Fundamentals",
  "certifications.cert2.issuer": "Great Learning Academy",
  "certifications.cert3.title": "Certificate in Java Programming",
  "certifications.cert3.issuer": "Great Learning Academy",
  "certifications.cert4.title": "Certificate in Web Design for Beginners",
  "certifications.cert4.issuer": "University of Moratuwa",
  "certifications.cert5.title": "Certificate in Introduction to Cybersecurity",
  "certifications.cert5.issuer": "Cisco Networking Academy",
  "certifications.cert6.title": "Certificate in AI/ML (Stage-01)",
  "certifications.cert6.issuer": "SLIIT",

  // Contact
  "contact.eyebrow": "// 06. Connect",
  "contact.title": "Get In Touch",
  "contact.desc": "I'm currently open to Software Engineering roles and collaborative projects. Whether you have an opportunity, a question, or just want to connect, feel free to send a message!",
  "contact.name": "Name",
  "contact.email": "Email",
  "contact.message": "Message",
  "contact.namePlaceholder": "John Doe",
  "contact.emailPlaceholder": "john@example.com",
  "contact.messagePlaceholder": "Hello! I'd like to discuss...",
  "contact.send": "Send Message",
  "contact.sending": "Sending...",
  "contact.success": "Message sent successfully!",
  "contact.error": "Something went wrong. Please try again.",
  "contact.networkError": "Failed to send. Please check your connection.",

  // Footer
  "footer.copyright": "© Designed & Built by Deshitha Nayanajith",
};

// German Translations
const translationDE = {
  // Navbar
  "nav.about": "Über mich",
  "nav.skills": "Fähigkeiten",
  "nav.experience": "Erfahrung",
  "nav.projects": "Projekte",
  "nav.certifications": "Zertifikate",
  "nav.contact": "Kontakt",

  // Hero
  "hero.status": "Offen für Software-Engineering-Positionen",
  "hero.greeting": "Hallo, mein Name ist",
  "hero.role1": "Full-Stack-Softwareentwickler",
  "hero.role2": ".NET, C# & React Spezialist",
  "hero.role3": "REST-API & Datenbank-Architekt",
  "hero.description": "BSc (Hons) Information Technology Absolvent (SLIIT) mit praktischer Full-Stack-Erfahrung aus zwei Unternehmenspraktika. Erfahren in .NET, C#, React, Entity Framework, LINQ und relationalen Datenbanken (Oracle, MS SQL, MySQL).",
  "hero.viewWork": "Meine Arbeit",
  "hero.downloadCV": "Lebenslauf herunterladen",

  // About
  "about.eyebrow": "// 01. Profil",
  "about.title": "Über mich",
  "about.bio1": "Hallo! Ich bin <strong>Deshitha Nayanajith</strong>, ein BSc (Hons) Information Technology Absolvent der SLIIT mit fundierter Full-Stack-Softwareentwicklungserfahrung aus zwei Unternehmenspraktika.",
  "about.bio2": "Mein Schwerpunkt liegt auf <strong>.NET-Technologien, C#, Entity Framework, LINQ, React</strong> sowie relationalen Datenbanken (<strong>MS SQL Server, MySQL, Oracle PL/SQL</strong>) – mit Fokus auf REST/JSON-Webservices und zuverlässige End-to-End-Systeme.",
  "about.bio3": "Ich arbeite gerne in agilen Scrum-Teams, schätze Peer-Code-Reviews und saubere OOP-Architektur und nutze moderne KI-gestützte Entwicklungsworkflows für schnelle, qualitativ hochwertige Ergebnisse.",
  "about.highlight1.title": "Full-Stack-Entwicklung",
  "about.highlight1.desc": "Entwicklung kompletter Web- und Mobile-Anwendungen mit .NET, React, Spring Boot und REST/JSON-Services.",
  "about.highlight2.title": "Datenbank- & API-Design",
  "about.highlight2.desc": "Entwurf optimierter Oracle-PL/SQL-, MS-SQL- und MySQL-Schemata, Stored Procedures und stabiler Backend-Pipelines.",
  "about.highlight3.title": "Agile & saubere Architektur",
  "about.highlight3.desc": "Bereitstellung wartbarer, getesteter Software in Agile/Scrum-Teams mit Code-Reviews und OOP-Best-Practices.",

  // Stats
  "stats.experience": "Unternehmenspraktika",
  "stats.projects": "Abgeschlossene Projekte",
  "stats.certifications": "Zertifizierungen",
  "stats.technologies": "Kerntechnologien",

  // Skills
  "skills.eyebrow": "// 02. Tech-Stack",
  "skills.title": "Technische Fähigkeiten",
  "skills.subtitle": "Technologien, Datenbanken und Entwicklungstools aus Unternehmenspraktika und Full-Stack-Projekten.",
  "skills.filterAll": "Alle",

  // Experience & Education
  "experience.eyebrow": "// 03. Karriere & Ausbildung",
  "experience.title": "Erfahrung & Ausbildung",
  "experience.workTitle": "Berufserfahrung",
  "experience.educationTitle": "Ausbildung",
  "experience.work1.role": "Praktikum Softwareentwicklung",
  "experience.work1.company": "Navitsa Technologies (Pvt) Ltd",
  "experience.work1.period": "2025 – 2026",
  "experience.work1.desc1": "Entwicklung und Optimierung von SQL-Stored-Procedures für effiziente Datenverarbeitungspipelines.",
  "experience.work1.desc2": "Programmierung dynamischer Berichtssysteme mit C# und .NET für klare Datenvisualisierungen.",
  "experience.work1.desc3": "Full-Stack-Beiträge zur Entwicklung und Wartung skalierbarer Unternehmenswebanwendungen.",
  "experience.work1.desc4": "Anforderungsanalyse in agilen Entwicklungsteams zur Konzeption, Skalierung und Prüfung von Softwarelösungen.",
  "experience.work1.desc5": "Praktische Erfahrung im modernen Datenbankmanagement, Systemdesign und Anwendungstest.",

  "experience.work2.role": "Praktikum Softwareentwicklung",
  "experience.work2.company": "Colombo Stock Exchange — Colombo, Sri Lanka",
  "experience.work2.period": "2024 – 2025",
  "experience.work2.desc1": "Analyse von Geschäftsanforderungen sowie Entwicklung und Bereitstellung von ASP.NET-Webanwendungen für den Börsenbetrieb.",
  "experience.work2.desc2": "Entwurf skalierbarer Oracle-Datenbanktabellen und -Views sowie PL/SQL-Stored-Procedures zur deutlichen Reduzierung der Verarbeitungszeiten.",
  "experience.work2.desc3": "Entwicklung eines Full-Stack-Kursregistrierungs- und Verwaltungsportals (ASP.NET) mit automatisierten E-Mails, Excel-Export und Genehmigungsworkflows.",
  "experience.work2.desc4": "Entwicklung und Bereitstellung einer RESTful API (OASYS) mit Oracle-Analytics zur Echtzeit-Berechnung von Broker-Umsätzen.",
  "experience.work2.desc5": "Modellierung komplexer Oracle-Tabellen und sicherer UIs für Investorengenehmigungen, Trade-Matching und Live-Transaktionsmonitoring (ECONNECT/CDS Perpetual Bond Module).",
  "experience.work2.desc6": "Wartung bestehender Codebasen und Teilnahme an Peer-Code-Reviews zur Qualitätssicherung.",

  "experience.edu1.degree": "BSc (Hons) in Information Technology",
  "experience.edu1.institution": "Sri Lanka Institute of Information Technology (SLIIT)",
  "experience.edu1.period": "2022 – 2026",
  "experience.edu1.desc1": "Umfassendes Studium mit Schwerpunkt auf Softwareentwicklung, Datenbankmanagement und modernen Web-/Mobile-Technologien.",
  "experience.edu1.desc2": "Abschluss von Modulen in Datenstrukturen, Algorithmen, objektorientierter Programmierung und Full-Stack-Entwicklung.",
  "experience.edu1.desc3": "Zusammenarbeit in agilen Teamprojekten nach realen Unternehmensarchitekturen.",
  "experience.edu1.desc4": "Abschluss des AI/ML (Stage-01)-Zertifikats begleitend zum Studium.",

  "experience.edu2.degree": "Abitur / Advanced Level — Engineering Technology",
  "experience.edu2.institution": "B/Diyathalawa M.M.V",
  "experience.edu2.period": "2019",
  "experience.edu2.desc1": "Abschluss des Advanced Level im Zweig Engineering Technology als analytische und technische Grundlage.",

  // Projects
  "projects.eyebrow": "// 04. Ausgewählte Arbeiten",
  "projects.title": "Ausgewählte Projekte",
  "projects.filter.all": "Alle",
  "projects.filter.web": "Web",
  "projects.filter.mobile": "Mobil",
  "projects.filter.desktop": "Desktop",
  "projects.viewDetails": "Details",

  "projects.project1.title": "Vasantha Iron Works POS",
  "projects.project1.desc": "Ein modernes, responsives webbasiertes POS- und Geschäftsmanagementsystem mit Echtzeit-Dashboard, Umsatzdiagrammen, Bestandswarnungen, Rechnungs-/Angebotsverwaltung, Rollen-Authentifizierung, PDF-Export und Docker-Deployment.",
  "projects.project1.feat1": "Interaktives Echtzeit-Dashboard mit Umsatz- und Bestandsanalysen.",
  "projects.project1.feat2": "Vollständige CRUD-Verwaltung für Kunden, Rechnungen, Angebote und Bestände.",
  "projects.project1.feat3": "Rollenbasierte Zugriffskontrolle (Admin/Mitarbeiter) und Sitzungsverwaltung.",
  "projects.project1.feat4": "Dynamische PDF-Rechnungs- und Angebotserstellung direkt im Browser.",
  "projects.project1.challenge": "Verarbeitung hoher Verkaufsvolumina und Bestandsaktualisierung in Echtzeit ohne Deadlocks.",
  "projects.project1.solution": "Implementierung ACID-konformer Transaktionen im Express/MySQL-Backend mit Triggern und Zeilensperren.",

  "projects.project2.title": "CocoShield",
  "projects.project2.desc": "Eine KI-gestützte Mobile-App zur Früherkennung von Kokosnusspalmen-Krankheiten mit GPS-Tracking, Live-Wetter-APIs, zweisprachiger NLP-Suche (Singhalesisch/Englisch), Krankheitskarten und Expertenchat.",
  "projects.project2.feat1": "KI-Bildverarbeitung zur Diagnose der Lethal-Yellowing-Krankheit.",
  "projects.project2.feat2": "GPS-Krankheitsverfolgung und Integration von Live-Wetter-APIs.",
  "projects.project2.feat3": "Zweisprachige NLP-Sucheingabe für singhalesische und englische Anfragen.",
  "projects.project2.feat4": "Sichere Chaträume zwischen Landwirten und Agrarexperten.",
  "projects.project2.challenge": "Zuverlässige Modellvorhersagen bei wechselnden Lichtverhältnissen im Freien.",
  "projects.project2.solution": "Intensive Daten-Augmentation beim Training des CNN-Modells erreichte 92 % Validierungsgenauigkeit.",

  "projects.project3.title": "CSE-Trade-Plus",
  "projects.project3.desc": "Eine Full-Stack-Plattform für Handelseinblicke der Colombo Stock Exchange (CSE) mit Spring Boot-Backend und Vite React-Frontend für Echtzeit-Kurse, Stimmungsanalysen und Intraday-Prognosen.",
  "projects.project3.feat1": "Echtzeit-Verfolgung von CSE-Aktientickern und Marktkapitalisierung.",
  "projects.project3.feat2": "Algorithmische Kauf-/Verkaufsempfehlungen auf Basis gleitender Durchschnitte.",
  "projects.project3.feat3": "Nachrichten-Stimmungsanalyse für positive, neutrale und negative Ausblicke.",
  "projects.project3.feat4": "Interaktive Intraday-Prognosediagramme.",
  "projects.project3.challenge": "Effiziente Aggregation von Kursen und Finanznachrichten ohne API-Limit-Überschreitung.",
  "projects.project3.solution": "Aufbau einer Caching-Schicht in Spring Boot zur deutlichen Reduzierung externer API-Aufrufe.",

  "projects.project4.title": "Universitäts-Verwaltungssystem",
  "projects.project4.desc": "Desktop-Verwaltungssystem mit C# und .NET sowie vollständiger CRUD-Funktionalität auf einer MySQL-Datenbank nach OOP-Prinzipien.",
  "projects.project4.feat1": "Vollständige CRUD-Verwaltung für Studierende, Kurse und Einschreibungen.",
  "projects.project4.feat2": "Normalisiertes MySQL-Datenbankschema mit parametrisierten Abfragen.",
  "projects.project4.feat3": "Modulare objektorientierte C#/.NET-Architektur in Visual Studio.",
  "projects.project4.feat4": "Intuitive Desktop-Oberfläche mit Validierung und Suchfiltern.",
  "projects.project4.challenge": "Saubere Trennung zwischen Desktop-UI und relationaler Datenzugriffslogik.",
  "projects.project4.solution": "Anwendung geschichteter OOP-Muster mit dedizierten Datenzugriffsklassen.",

  "projects.project5.title": "Fitness-Webanwendung",
  "projects.project5.desc": "Sichere RESTful-Webplattform mit Spring Boot und MongoDB für Benutzerauthentifizierung, Trainingsplanung und Fortschrittsprotokollierung nach MVC-Architektur.",
  "projects.project5.feat1": "Sichere Benutzerauthentifizierung und Sitzungsverwaltung.",
  "projects.project5.feat2": "Individuelle Trainingsplanerstellung und Übungsplanung.",
  "projects.project5.feat3": "Tägliche Fortschrittsprotokollierung mit Verlauf.",
  "projects.project5.feat4": "RESTful Spring-Boot-API mit flexiblem MongoDB-Dokumentenmodell.",
  "projects.project5.challenge": "Effiziente Speicherung variabler Trainingspläne und verschachtelter Protokolle.",
  "projects.project5.solution": "Kombination aus eingebetteten MongoDB-Dokumenten und sauberer Spring-Boot-MVC-Struktur.",

  "projects.project6.title": "Virtual Dress Room",
  "projects.project6.desc": "AR-basierte E-Commerce-Mobile-App mit React Native und Cloud-gehostetem Firebase-Backend für virtuelles Anprobieren in Echtzeit.",
  "projects.project6.feat1": "Echtzeit-AR-Kleidungsüberlagerung und virtuelle Anprobe.",
  "projects.project6.feat2": "Firebase-Authentifizierung, Katalogspeicher und Echtzeit-Synchronisation.",
  "projects.project6.feat3": "Plattformübergreifendes Mobile-Shopping-Erlebnis mit React Native.",
  "projects.project6.feat4": "Schnelle Produktauswahl, Größenvorschau und Wunschliste.",
  "projects.project6.challenge": "Flüssiges AR-Rendering bei gleichzeitiger Cloud-Synchronisation von Produktassets.",
  "projects.project6.solution": "Vorladen kompakter Overlay-Texturen und lokales Caching von Firebase-Metadaten.",

  "projects.modal.features": "Hauptmerkmale",
  "projects.modal.challenges": "Herausforderungen & Lösungen",
  "projects.modal.challenge": "Herausforderung:",
  "projects.modal.solution": "Lösung:",
  "projects.modal.code": "Code ansehen",
  "projects.modal.demo": "Live-Demo",
  "projects.modal.close": "Details schließen",

  // Certifications
  "certifications.eyebrow": "// 05. Qualifikationen",
  "certifications.title": "Zertifizierungen",
  "certifications.cert1.title": "AWS Academy Graduate – Cloud Foundations",
  "certifications.cert1.issuer": "AWS Academy",
  "certifications.cert2.title": "Zertifikat in .NET Fundamentals",
  "certifications.cert2.issuer": "Great Learning Academy",
  "certifications.cert3.title": "Zertifikat in Java Programming",
  "certifications.cert3.issuer": "Great Learning Academy",
  "certifications.cert4.title": "Zertifikat in Web Design for Beginners",
  "certifications.cert4.issuer": "University of Moratuwa",
  "certifications.cert5.title": "Zertifikat in Introduction to Cybersecurity",
  "certifications.cert5.issuer": "Cisco Networking Academy",
  "certifications.cert6.title": "Zertifikat in AI/ML (Stage-01)",
  "certifications.cert6.issuer": "SLIIT",

  // Contact
  "contact.eyebrow": "// 06. Kontakt",
  "contact.title": "Kontakt aufnehmen",
  "contact.desc": "Ich bin derzeit offen für Positionen im Bereich Software Engineering sowie spannende Projekte. Schreiben Sie mir gerne eine Nachricht!",
  "contact.name": "Name",
  "contact.email": "E-Mail",
  "contact.message": "Nachricht",
  "contact.namePlaceholder": "Max Mustermann",
  "contact.emailPlaceholder": "max@beispiel.de",
  "contact.messagePlaceholder": "Hallo! Ich möchte gerne besprechen...",
  "contact.send": "Nachricht senden",
  "contact.sending": "Wird gesendet...",
  "contact.success": "Nachricht erfolgreich gesendet!",
  "contact.error": "Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.",
  "contact.networkError": "Senden fehlgeschlagen. Bitte überprüfen Sie Ihre Verbindung.",

  // Footer
  "footer.copyright": "© Entworfen & Entwickelt von Deshitha Nayanajith",
};

const resources = {
  en: { translation: translationEN },
  de: { translation: translationDE },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
