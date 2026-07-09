import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// English Translations
const translationEN = {
  // Navbar
  "nav.about": "About",
  "nav.skills": "Skills",
  "nav.experience": "Experience",
  "nav.projects": "Projects",
  "nav.contact": "Contact",

  // Hero
  "hero.greeting": "Hi, my name is",
  "hero.subtitle": "Building scalable web applications.",
  "hero.description": "I'm a software engineer specializing in building (and occasionally designing) exceptional digital experiences. Currently, I'm focused on building accessible, human-centered products.",
  "hero.viewWork": "View My Work",
  "hero.downloadCV": "Download CV",

  // About
  "about.title": "About Me",
  "about.bio1": "Hi! I'm <strong>Deshitha Nayanajith</strong>, a passionate Software Engineer who loves turning complex problems into elegant, scalable solutions. I specialize in building full-stack web and mobile applications with a strong focus on clean architecture and great user experience.",
  "about.bio2": "I'm always at the forefront of modern development practices. I actively leverage <strong>AI-assisted development tools</strong> to accelerate delivery, write cleaner and more efficient code, and stay ahead in a rapidly evolving tech landscape.",
  "about.bio3": "When I'm not coding, I enjoy exploring new technologies, contributing to open-source projects, and continuously sharpening my skills to deliver the best possible software.",
  "about.highlight1.title": "Full-Stack Development",
  "about.highlight1.desc": "Building end-to-end web and mobile applications with modern frameworks and best practices.",
  "about.highlight2.title": "AI-Powered Workflow",
  "about.highlight2.desc": "Leveraging cutting-edge AI development tools to write cleaner code and ship features faster.",
  "about.highlight3.title": "Scalable Architecture",
  "about.highlight3.desc": "Designing robust, maintainable systems that can grow with the product and business.",

  // Skills
  "skills.title": "My Skills",

  // Experience
  "experience.title": "Experience & Education",
  "experience.workTitle": "Work Experience",
  "experience.educationTitle": "Education",
  "experience.work1.role": "Software Engineering Internship",
  "experience.work1.company": "Navitsa Technologies (Pvt) Ltd",
  "experience.work1.period": "2025 - 2026",
  "experience.work1.desc1": "Developed and optimized SQL stored procedures for efficient data processing and retrieval.",
  "experience.work1.desc2": "Designed and generated dynamic reports using C# and related technologies.",
  "experience.work1.desc3": "Built and maintained web applications, contributing to both frontend and backend development.",
  "experience.work1.desc4": "Collaborated with team members to analyze requirements and implement scalable solutions.",
  "experience.work1.desc5": "Gained hands-on experience in database management, system design, and application development.",
  "experience.work2.role": "Software Engineering Internship",
  "experience.work2.company": "Colombo Stock Exchange",
  "experience.work2.period": "Past Experience",
  "experience.work2.desc1": "Developed and maintained internal web applications using ASP.NET to support stock exchange operations.",
  "experience.work2.desc2": "Designed and managed Oracle database tables and views to handle large-scale financial data securely and efficiently.",
  "experience.work2.desc3": "Wrote, modified, and optimized PL/SQL procedures and worked extensively with Oracle stored procedures.",
  "experience.work2.desc4": "Integrated ASP.NET front-end with Oracle back-end to ensure seamless data flow.",
  "experience.work2.desc5": "Collaborated with senior developers and DBAs to improve system features and reliability.",
  "experience.work2.desc6": "Key Projects: Education Academy Portal, OASYS API Development, and Perpetual Bond Module.",
  "experience.edu1.degree": "Bachelor of Information Technology",
  "experience.edu1.institution": "Sri Lanka Institute of Information Technology",
  "experience.edu1.period": "2021 - 2026",
  "experience.edu1.desc1": "Comprehensive undergraduate studies focusing on software engineering, database management, and modern web technologies.",
  "experience.edu1.desc2": "Actively participated in practical assignments and projects that simulated real-world IT challenges.",
  "experience.edu1.desc3": "Completed coursework in Data Structures, Algorithms, Object-Oriented Programming, and Web Application Development.",
  "experience.edu1.desc4": "Collaborated with peers on team-based software engineering projects utilizing Agile methodologies.",
  "experience.edu1.desc5": "Consistently maintained high academic standing while engaging in extracurricular coding activities.",

  // Projects
  "projects.title": "Featured Projects",
  "projects.filter.all": "All",
  "projects.filter.web": "Web",
  "projects.filter.mobile": "Mobile",
  "projects.project1.title": "Vasantha Iron Works POS",
  "projects.project1.desc": "A modern, responsive web-based POS & Business Management System. Features a real-time dashboard with revenue charts & stock alerts, full customer/invoice/quotation/inventory management, role-based auth (Admin/Staff), PDF generation, and Dockerised deployment.",
  "projects.project1.feat1": "Real-time interactive dashboard with sales & stock analytics charts.",
  "projects.project1.feat2": "Full CRUD management for customers, invoices, quotations, and stock inventory.",
  "projects.project1.feat3": "Granular role-based access control (Admin/Staff) and session management.",
  "projects.project1.feat4": "Dynamic PDF invoice & quotation generator directly in the browser.",
  "projects.project1.challenge": "Processing high-volume sales transactions and updating inventory in real-time without database deadlock or inconsistency.",
  "projects.project1.solution": "Implemented ACID compliant transactions in Express/MySQL backend with custom database triggers and row-level locking.",

  "projects.project2.title": "CocoShield",
  "projects.project2.desc": "A mobile-first platform to help coconut farmers across Sri Lanka detect and manage tree diseases-especially Lethal Yellowing Disease-using AI-powered image analysis and real-time reporting tools. Features NLP bilingual (Sinhala/English) input, disease maps, expert chat, and role-based access for Users, Officers, and Admins.",
  "projects.project2.feat1": "AI image processing to diagnose Lethal Yellowing Disease in coconuts.",
  "projects.project2.feat2": "Bilingual NLP search input supporting Sinhala and English queries.",
  "projects.project2.feat3": "Interactive map showing regional spread of tree diseases.",
  "projects.project2.feat4": "Secure messaging rooms linking farmers with local agricultural officers.",
  "projects.project2.challenge": "Ensuring the AI model could make accurate predictions in varying outdoor light settings and orientations.",
  "projects.project2.solution": "Applied intensive data augmentation (brightness, rotation, zoom) to train the CNN model, achieving a robust 92% validation accuracy.",

  "projects.project3.title": "CSE-Trade-Plus",
  "projects.project3.desc": "A full-stack Colombo Stock Exchange (CSE) trading insights platform featuring a Spring Boot backend and Vite React frontend. Provides real-time stock highlights, sentiment indicators, automated buy/sell recommendations, and interactive intraday forecasting charts.",
  "projects.project3.feat1": "Real-time tracking of CSE stock tickers and market cap movements.",
  "projects.project3.feat2": "Algorithmic buy/sell recommendation engine based on moving averages.",
  "projects.project3.feat3": "News sentiment analyzer indicating positive, negative, or neutral stock outlooks.",
  "projects.project3.feat4": "Interactive intraday stock value forecasting charts.",
  "projects.project3.challenge": "Aggregating stock values and financial news from multiple sources efficiently without hitting API rate limits.",
  "projects.project3.solution": "Designed a Redis caching layer in Spring Boot to store stock telemetry, reducing external API hits by 70%.",

  "projects.project4.title": "E-Commerce Platform",
  "projects.project4.desc": "A full-stack e-commerce solution with user authentication, product management, and a seamless checkout experience. Built for scale and performance.",
  "projects.project4.feat1": "User profiles with order history and billing preferences.",
  "projects.project4.feat2": "Dynamic cart operations with fast state syncing.",
  "projects.project4.feat3": "Integrated secure credit card payment mock gateway.",
  "projects.project4.feat4": "Admin panel to list, edit, or remove inventory products.",
  "projects.project4.challenge": "Preventing layout shifting and long load times on image-heavy product grids.",
  "projects.project4.solution": "Implemented NextJS Image component with priority loader and pre-fetched critical checkout routes.",

  "projects.project5.title": "Task Management System",
  "projects.project5.desc": "A beautifully designed Kanban board application for teams to manage projects, assign tasks, and track progress in real-time.",
  "projects.project5.feat1": "Interactive drag-and-drop task boards and customizable columns.",
  "projects.project5.feat2": "Real-time task synchronization for multiple team members.",
  "projects.project5.feat3": "Subtask lists, attachments, and user assignments.",
  "projects.project5.feat4": "Task activity logs for complete audit history.",
  "projects.project5.challenge": "Synchronizing dragging states across multiple screens in real-time.",
  "projects.project5.solution": "Utilized WebSockets to emit drag events instantly, updating the UI layout seamlessly for all users.",

  "projects.project6.title": "Expense Tracker Pro",
  "projects.project6.desc": "An intuitive mobile app helping users track their daily expenses, categorize spending, and stick to their monthly budgets.",
  "projects.project6.feat1": "Expense log with categories, dates, and receipt tags.",
  "projects.project6.feat2": "Visual charts showing monthly spending breakdowns.",
  "projects.project6.feat3": "Target budget setting with push warnings when near limit.",
  "projects.project6.feat4": "Exportable logs in CSV and PDF formats.",
  "projects.project6.challenge": "Ensuring database operations are safe, offline-first, and run smoothly on old devices.",
  "projects.project6.solution": "Created an offline-first SQLite sync loop that queues updates and pushes them to cloud when connected.",

  "projects.modal.features": "Key Features",
  "projects.modal.challenges": "Challenges & Solutions",
  "projects.modal.challenge": "Challenge:",
  "projects.modal.solution": "Solution:",
  "projects.modal.code": "View Code",
  "projects.modal.demo": "Live Demo",
  "projects.modal.close": "Close Details",

  // Contact
  "contact.title": "Get In Touch",
  "contact.desc": "I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!",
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

  // Stats
  "stats.experience": "Year of Experience",
  "stats.projects": "Projects Completed",
  "stats.technologies": "Technologies",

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
  "nav.contact": "Kontakt",

  // Hero
  "hero.greeting": "Hallo, mein Name ist",
  "hero.subtitle": "Erstelle skalierbare Webanwendungen.",
  "hero.description": "Ich bin ein Softwareentwickler, der sich auf den Aufbau (und gelegentlich das Design) von außergewöhnlichen digitalen Erlebnissen spezialisiert hat. Derzeit konzentriere ich mich auf den Aufbau barrierefreier, menschenzentrierter Produkte.",
  "hero.viewWork": "Meine Arbeit",
  "hero.downloadCV": "Lebenslauf herunterladen",

  // About
  "about.title": "Über mich",
  "about.bio1": "Hallo! Ich bin <strong>Deshitha Nayanajith</strong>, ein leidenschaftlicher Softwareentwickler, der es liebt, komplexe Probleme in elegante, skalierbare Lösungen zu verwandeln. Ich bin spezialisiert auf die Entwicklung von Full-Stack-Web- und Mobile-Anwendungen mit starkem Fokus auf saubere Architektur und hervorragende Benutzererfahrung.",
  "about.bio2": "Ich bin stets an der Spitze moderner Entwicklungspraktiken. Ich nutze aktiv <strong>KI-gestützte Entwicklungstools</strong>, um die Lieferung zu beschleunigen, saubereren und effizienteren Code zu schreiben und in einer sich schnell entwickelnden Technologielandschaft die Nase vorn zu haben.",
  "about.bio3": "Wenn ich nicht programmiere, erkunde ich gerne neue Technologien, trage zu Open-Source-Projekten bei und schärfe kontinuierlich meine Fähigkeiten, um die bestmögliche Software zu liefern.",
  "about.highlight1.title": "Full-Stack-Entwicklung",
  "about.highlight1.desc": "Entwicklung kompletter Web- und Mobile-Anwendungen mit modernen Frameworks und Best Practices.",
  "about.highlight2.title": "KI-gestützter Workflow",
  "about.highlight2.desc": "Nutzung modernster KI-Entwicklungstools für saubereren Code und schnellere Feature-Auslieferung.",
  "about.highlight3.title": "Skalierbare Architektur",
  "about.highlight3.desc": "Entwurf robuster, wartbarer Systeme, die mit dem Produkt und dem Unternehmen wachsen können.",

  // Skills
  "skills.title": "Meine Fähigkeiten",

  // Experience
  "experience.title": "Erfahrung & Ausbildung",
  "experience.workTitle": "Berufserfahrung",
  "experience.educationTitle": "Ausbildung",
  "experience.work1.role": "Praktikum Softwareentwicklung",
  "experience.work1.company": "Navitsa Technologies (Pvt) Ltd",
  "experience.work1.period": "2025 - 2026",
  "experience.work1.desc1": "Entwicklung und Optimierung von SQL-Stored-Procedures für effiziente Datenverarbeitung und -abfrage.",
  "experience.work1.desc2": "Entwurf und Erstellung dynamischer Berichte mit C# und verwandten Technologien.",
  "experience.work1.desc3": "Erstellung und Wartung von Webanwendungen mit Beiträgen zur Frontend- und Backend-Entwicklung.",
  "experience.work1.desc4": "Zusammenarbeit mit Teammitgliedern zur Analyse von Anforderungen und Implementierung skalierbarer Lösungen.",
  "experience.work1.desc5": "Praktische Erfahrung im Datenbankmanagement, Systemdesign und Anwendungsentwicklung gesammelt.",
  "experience.work2.role": "Praktikum Softwareentwicklung",
  "experience.work2.company": "Colombo Stock Exchange",
  "experience.work2.period": "Frühere Erfahrung",
  "experience.work2.desc1": "Entwicklung und Wartung interner Webanwendungen mit ASP.NET zur Unterstützung des Börsenbetriebs.",
  "experience.work2.desc2": "Entwurf und Verwaltung von Oracle-Datenbanktabellen und -views zur sicheren und effizienten Verarbeitung großer Finanzdatenmengen.",
  "experience.work2.desc3": "Erstellung, Änderung und Optimierung von PL/SQL-Prozeduren und intensive Arbeit mit Oracle Stored Procedures.",
  "experience.work2.desc4": "Integration von ASP.NET-Frontend mit Oracle-Backend für nahtlosen Datenfluss.",
  "experience.work2.desc5": "Zusammenarbeit mit erfahrenen Entwicklern und DBAs zur Verbesserung von Systemfunktionen und -zuverlässigkeit.",
  "experience.work2.desc6": "Schlüsselprojekte: Education Academy Portal, OASYS API-Entwicklung und Perpetual Bond Modul.",
  "experience.edu1.degree": "Bachelor of Information Technology",
  "experience.edu1.institution": "Sri Lanka Institute of Information Technology",
  "experience.edu1.period": "2021 - 2026",
  "experience.edu1.desc1": "Umfassendes Grundstudium mit Schwerpunkt auf Softwareentwicklung, Datenbankmanagement und modernen Webtechnologien.",
  "experience.edu1.desc2": "Aktive Teilnahme an praktischen Aufgaben und Projekten, die reale IT-Herausforderungen simulierten.",
  "experience.edu1.desc3": "Abschluss von Kursen in Datenstrukturen, Algorithmen, objektorientierter Programmierung und Webanwendungsentwicklung.",
  "experience.edu1.desc4": "Zusammenarbeit mit Kommilitonen an teambasierten Softwareentwicklungsprojekten unter Verwendung agiler Methoden.",
  "experience.edu1.desc5": "Konstant hohe akademische Leistungen bei gleichzeitigem Engagement in außercurricularen Coding-Aktivitäten.",

  // Projects
  "projects.title": "Ausgewählte Projekte",
  "projects.filter.all": "Alle",
  "projects.filter.web": "Web",
  "projects.filter.mobile": "Mobil",
  "projects.project1.title": "Vasantha Iron Works POS",
  "projects.project1.desc": "Ein modernes, responsives webbasiertes POS- und Geschäftsmanagementsystem. Bietet ein Echtzeit-Dashboard mit Umsatzdiagrammen und Bestandswarnungen, vollständige Kunden-/Rechnungs-/Angebots-/Bestandsverwaltung, rollenbasierte Authentifizierung (Admin/Mitarbeiter), PDF-Generierung und Docker-Deployment.",
  "projects.project1.feat1": "Interaktives Echtzeit-Dashboard mit Umsatz- und Bestandsanalysen.",
  "projects.project1.feat2": "Vollständige CRUD-Verwaltung für Kunden, Rechnungen, Angebote und Bestände.",
  "projects.project1.feat3": "Feingranulare rollenbasierte Zugriffskontrolle (Admin/Personal) und Sitzungsverwaltung.",
  "projects.project1.feat4": "Dynamische PDF-Rechnungs- und Angebotserstellung direkt im Browser.",
  "projects.project1.challenge": "Verarbeitung von Verkäufen mit hohem Volumen und Aktualisierung des Bestands in Echtzeit ohne Deadlocks.",
  "projects.project1.solution": "Implementierung von ACID-konformen Transaktionen im Express/MySQL-Backend mit Datenbank-Triggern und Zeilensperren.",

  "projects.project2.title": "CocoShield",
  "projects.project2.desc": "Eine Mobile-First-Plattform, die Kokosnussbauern in Sri Lanka hilft, Baumkrankheiten zu erkennen und zu behandeln – insbesondere die Lethal-Yellowing-Krankheit – mithilfe KI-gestützter Bildanalyse und Echtzeit-Berichtstools. Mit NLP-zweisprachiger Eingabe (Singhalesisch/Englisch), Krankheitskarten, Expertenchat und rollenbasiertem Zugriff.",
  "projects.project2.feat1": "KI-Bildverarbeitung zur Diagnose der Lethal-Yellowing-Krankheit bei Kokosnüssen.",
  "projects.project2.feat2": "Zweisprachige NLP-Sucheingabe, die singhalesische und englische Anfragen unterstützt.",
  "projects.project2.feat3": "Interaktive Karte zur Darstellung der regionalen Verbreitung von Baumkrankheiten.",
  "projects.project2.feat4": "Sichere Chaträume zur Verbindung von Landwirten mit Agrarbeamten.",
  "projects.project2.challenge": "Sicherstellung genauer Modellvorhersagen bei unterschiedlichen Lichtverhältnissen im Freien.",
  "projects.project2.solution": "Intensive Daten-Augmentation (Helligkeit, Rotation, Zoom) beim Training des CNN-Modells führte zu 92% Validierungsgenauigkeit.",

  "projects.project3.title": "CSE-Trade-Plus",
  "projects.project3.desc": "Eine Full-Stack-Plattform für Handelseinblicke der Colombo Stock Exchange (CSE) mit Spring Boot-Backend und Vite React-Frontend. Bietet Echtzeit-Aktienhervorhebungen, Stimmungsindikatoren, automatisierte Kauf-/Verkaufsempfehlungen und interaktive Intraday-Prognosediagramme.",
  "projects.project3.feat1": "Echtzeit-Verfolgung von CSE-Aktientickern und Marktkapitalisierungsbewegungen.",
  "projects.project3.feat2": "Algorithmische Kauf-/Verkaufsempfehlungen basierend auf gleitenden Durchschnitten.",
  "projects.project3.feat3": "Nachrichten-Stimmungsanalyse zur Indikation positiver, negativer oder neutraler Aussichten.",
  "projects.project3.feat4": "Interaktive Diagramme zur intraday Vorhersage von Aktienwerten.",
  "projects.project3.challenge": "Effiziente Aggregation von Aktienwerten und Finanznachrichten aus mehreren Quellen ohne API-Limits zu verletzen.",
  "projects.project3.solution": "Entwurf einer Redis-Caching-Ebene in Spring Boot zur Speicherung von Telemetriedaten, was externe API-Aufrufe um 70% reduzierte.",

  "projects.project4.title": "E-Commerce-Plattform",
  "projects.project4.desc": "Eine Full-Stack-E-Commerce-Lösung mit Benutzerauthentifizierung, Produktverwaltung und einem nahtlosen Checkout-Erlebnis. Entwickelt für Skalierbarkeit und Leistung.",
  "projects.project4.feat1": "Benutzerprofile mit Bestellverlauf und Rechnungspräferenzen.",
  "projects.project4.feat2": "Dynamische Warenkorboperationen mit schneller Zustandssynchronisierung.",
  "projects.project4.feat3": "Integriertes sicheres Kreditkarten-Zahlungsgateway (Mock).",
  "projects.project4.feat4": "Admin-Panel zum Auflisten, Bearbeiten oder Entfernen von Produkten.",
  "projects.project4.challenge": "Vermeidung von Layout-Verschiebungen und langen Ladezeiten bei bildintensiven Produktgittern.",
  "projects.project4.solution": "Implementierung der NextJS-Bildkomponente mit Prioritätslader und Vorabruf kritischer Checkout-Routen.",

  "projects.project5.title": "Aufgabenverwaltungssystem",
  "projects.project5.desc": "Eine schön gestaltete Kanban-Board-Anwendung für Teams zur Verwaltung von Projekten, Zuweisung von Aufgaben und Verfolgung des Fortschritts in Echtzeit.",
  "projects.project5.feat1": "Interaktive Drag-and-Drop-Taskboards und anpassbare Spalten.",
  "projects.project5.feat2": "Echtzeit-Synchronisierung von Aufgaben für mehrere Teammitglieder.",
  "projects.project5.feat3": "Unteraufgabenlisten, Anhänge und Aufgabenzuweisungen.",
  "projects.project5.feat4": "Aktivitätsprotokolle für eine vollständige Audit-Historie.",
  "projects.project5.challenge": "Echtzeit-Synchronisierung des Ziehstatus über mehrere Bildschirme hinweg.",
  "projects.project5.solution": "Nutzung von WebSockets zur sofortigen Übertragung von Drag-Events für eine nahtlose UI-Aktualisierung.",

  "projects.project6.title": "Ausgaben-Tracker Pro",
  "projects.project6.desc": "Eine intuitive mobile App, die Benutzern hilft, ihre täglichen Ausgaben zu verfolgen, Ausgaben zu kategorisieren und ihr monatliches Budget einzuhalten.",
  "projects.project6.feat1": "Ausgabenprotokoll mit Kategorien, Daten und Beleg-Tags.",
  "projects.project6.feat2": "Visuelle Diagramme zur Darstellung der monatlichen Ausgabenverteilung.",
  "projects.project6.feat3": "Budgetplanung mit Push-Benachrichtigungen bei Limitüberschreitung.",
  "projects.project6.feat4": "Exportierbare Protokolle in den Formaten CSV und PDF.",
  "projects.project6.challenge": "Sicherstellung sicherer, offline-fähiger und flüssiger Datenbankoperationen auf alten Geräten.",
  "projects.project6.solution": "Erstellung einer Offline-First SQLite-Synchronisierungsschleife, die Updates in die Warteschlange stellt.",

  "projects.modal.features": "Hauptmerkmale",
  "projects.modal.challenges": "Herausforderungen & Lösungen",
  "projects.modal.challenge": "Herausforderung:",
  "projects.modal.solution": "Lösung:",
  "projects.modal.code": "Code ansehen",
  "projects.modal.demo": "Live-Demo",
  "projects.modal.close": "Details schließen",

  // Contact
  "contact.title": "Kontakt aufnehmen",
  "contact.desc": "Ich bin derzeit auf der Suche nach neuen Möglichkeiten. Ob Sie eine Frage haben oder einfach nur Hallo sagen möchten – ich werde mein Bestes tun, um Ihnen zu antworten!",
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

  // Stats
  "stats.experience": "Jahr Erfahrung",
  "stats.projects": "Projekte abgeschlossen",
  "stats.technologies": "Technologien",

  // Footer
  "footer.copyright": "© Entworfen & Entwickelt von Deshitha Nayanajith",
};

const resources = {
  en: { translation: translationEN },
  de: { translation: translationDE }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en", // Default language
    fallbackLng: "en",
    interpolation: {
      escapeValue: false 
    }
  });

export default i18n;
