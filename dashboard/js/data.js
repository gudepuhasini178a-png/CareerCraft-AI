const AI_API_KEY = ""; // TODO: Add your AI API key here in the future
let tpl=1, photoData="", fontScale=100, canvasZoom=0.82;
let sampleData={name:"Aarav Sharma",role:"Senior Full-Stack & AI Engineer",email:"aarav@domain.com",phone:"+91 98765 43210",loc:"Hyderabad, India",link:"linkedin.com/in/aaravsharma",summary:"Results-driven Computer Science student and full-stack developer. Built scalable web applications using React, Node.js, Python, and AI integrations.",edu:"B.Tech, Computer Science — Chaitanya Deemed to be University (2024 - 2028)\nIntermediate — 94%",skills:"HTML, CSS, JavaScript, Python, React, Git, SQL, Figma",proj:"CareerCraft AI — AI-powered resume builder and ATS analyzer.\nStudent Portfolio — Responsive portfolio with Midnight Obsidian design.",exp:"Software Developer Intern @ TechNova — Built REST APIs and improved page load speed by 35%."};
let templates=[
{n:"Dreamy Glass",d:"Soft pink-purple, modern",c:"linear-gradient(90deg,#FF2E8A,#B48BFF)",mini:"background:linear-gradient(135deg,#FFE0EC,#E6C6FF);color:#2A1630",txt:"DREAMY",accent:"#FF2E8A"},
{n:"Professional",d:"Clean, formal for HR",c:"#7A3AFF",mini:"background:#fff;border:1px solid #7A3AFF;color:#7A3AFF",txt:"PRO",accent:"#7A3AFF"},
{n:"Dark Premium",d:"Bold, dark portfolio",c:"#2A1630",mini:"background:#2A1630;color:#fff",txt:"DARK",accent:"#FF8AB8",bg:"#2A1630",fg:"#FFFFFF",mut:"#E6C6FF"},
{n:"Minimal White",d:"Simple, ATS friendly",c:"#111",mini:"background:#fff;border:1px solid #ddd;color:#111",txt:"MINIMAL",accent:"#111111"},
{n:"Pastel Pink",d:"Soft pink, clean",c:"#FF8AB8",mini:"background:#FFF5F8;color:#FF2E8A",txt:"PASTEL",accent:"#FF2E8A",bg:"#FFF5F8"},
{n:"Ocean Blue",d:"Confident, corporate",c:"#2563EB",mini:"background:#EFF6FF;color:#2563EB",txt:"OCEAN",accent:"#2563EB"},
{n:"Mint Fresh",d:"Fresh green, calm",c:"#059669",mini:"background:#F0FDF4;color:#059669",txt:"MINT",accent:"#059669",bg:"#F0FDF4"},
{n:"Sunset Orange",d:"Energetic, creative",c:"#EA580C",mini:"background:#FFF7ED;color:#EA580C",txt:"SUNSET",accent:"#EA580C"},
{n:"Lavender",d:"Purple, elegant",c:"#7C3AED",mini:"background:#F5F0FF;color:#7C3AED",txt:"LAVENDER",accent:"#7C3AED",bg:"#F5F0FF"},
{n:"Royal Gold",d:"Premium, classic",c:"#F59E0B",mini:"background:#FFFBEB;color:#B45309",txt:"ROYAL",accent:"#B45309",bg:"#FFFBEB"},
{n:"Midnight Obsidian",d:"Deep obsidian & gold",c:"#E6C78B",mini:"background:#0B1124;border:1px solid #E6C78B;color:#F7E7CE",txt:"OBSIDIAN",accent:"#E6C78B",bg:"#0B1124",fg:"#F7E7CE",mut:"#A7B1C8"},
{n:"Champagne Executive",d:"Luxury executive look",c:"#C8A252",mini:"background:#FAF6EE;color:#8A6B24",txt:"CHAMPAGNE",accent:"#9A7B2C",bg:"#FAF6EE"},
{n:"Tech Slate",d:"Sharp developer layout",c:"#334155",mini:"background:#F1F5F9;color:#0F172A",txt:"SLATE",accent:"#334155"},
{n:"Emerald Pro",d:"Balanced & crisp",c:"#10B981",mini:"background:#ECFDF5;color:#047857",txt:"EMERALD",accent:"#047857"},
{n:"Crimson Edge",d:"Bold leadership style",c:"#DC2626",mini:"background:#FEF2F2;color:#B91C1C",txt:"CRIMSON",accent:"#B91C1C"},
{n:"Arctic Cyan",d:"Cool modern tech",c:"#0891B2",mini:"background:#ECFEFF;color:#0E7490",txt:"ARCTIC",accent:"#0891B2"},
{n:"Indigo Spark",d:"Clean startup vibe",c:"#4F46E5",mini:"background:#EEF2FF;color:#4338CA",txt:"INDIGO",accent:"#4F46E5"},
{n:"Rose Quartz",d:"Warm, creative portfolio",c:"#E11D48",mini:"background:#FFF1F2;color:#BE123C",txt:"ROSE",accent:"#BE123C"},
{n:"Amber Glow",d:"Warm & approachable",c:"#D97706",mini:"background:#FFFBEB;color:#B45309",txt:"AMBER",accent:"#D97706"},
{n:"Nordic Frost",d:"Clean Scandinavian",c:"#0284C7",mini:"background:#F0F9FF;color:#0369A1",txt:"NORDIC",accent:"#0284C7"},
{n:"Charcoal Noir",d:"Sleek dark contrast",c:"#38BDF8",mini:"background:#111827;color:#F9FAFB",txt:"NOIR",accent:"#38BDF8",bg:"#111827",fg:"#F9FAFB",mut:"#9CA3AF"},
{n:"Teal Horizon",d:"Fresh product manager",c:"#0D9488",mini:"background:#F0FDFA;color:#0F766E",txt:"TEAL",accent:"#0D9488"},
{n:"Violet Velvet",d:"Distinctive designer",c:"#9333EA",mini:"background:#FAF5FF;color:#7E22CE",txt:"VIOLET",accent:"#9333EA"},
{n:"Bronze Classic",d:"Traditional academic",c:"#92400E",mini:"background:#FEF3C7;color:#78350F",txt:"BRONZE",accent:"#92400E"},
{n:"Cobalt Grid",d:"Structured engineering",c:"#1D4ED8",mini:"background:#DBEAFE;color:#1E40AF",txt:"COBALT",accent:"#1D4ED8"},
{n:"Sage Minimal",d:"Calm, ATS-optimized",c:"#4D7C0F",mini:"background:#F7FEE7;color:#3F6212",txt:"SAGE",accent:"#4D7C0F"},
{n:"Plum Prestige",d:"Refined analytical",c:"#86198F",mini:"background:#FDF4FF;color:#701A75",txt:"PLUM",accent:"#86198F"},
{n:"Silver Mono",d:"Ultra-clean monochrome",c:"#52525B",mini:"background:#FAFAFA;border:1px solid #D4D4D8;color:#27272A",txt:"MONO",accent:"#3F3F46"}
];
const domainSkills={
tech:['HTML','CSS','JavaScript','TypeScript','React','Node.js','Python','Java','C++','SQL','MongoDB','Git','Docker','AWS','Kubernetes','REST APIs','Machine Learning','Data Structures'],
medical:['Clinical Diagnosis','Patient Care','Electronic Health Records (EHR)','Surgery Assistance','Emergency Triage','Pharmacology','HIPAA Compliance','Medical Ethics','Diagnostic Imaging','ICU Management','Pediatrics','Telemedicine','CPR & ACLS','Clinical Research'],
civil:['AutoCAD','Revit','STAAD.Pro','Structural Analysis','Site Supervision','Surveying','Concrete Technology','Quantity Surveying','Primavera P6','Geotechnical Engineering','BIM Modeling','Blueprint Reading','Safety Compliance (OSHA)','Estimation & Costing'],
mechelec:['SolidWorks','ANSYS','CATIA','MATLAB','PLC Programming','CAD/CAM','Thermodynamics','HVAC Design','Circuit Design','PCB Layout','Robotics','Six Sigma','Lean Manufacturing','Quality Control'],
finance:['Financial Modeling','Excel & VBA','Tally','SAP','QuickBooks','Auditing','Taxation','Risk Management','Budgeting','Corporate Finance','Financial Reporting','Equity Research','IFRS','Strategic Planning'],
design:['Figma','Adobe Photoshop','Illustrator','After Effects','Premiere Pro','UI/UX Design','Wireframing','Prototyping','Typography','Brand Identity','Motion Graphics','Blender 3D','Video Editing'],
marketing:['Digital Marketing','SEO/SEM','Google Analytics','Content Strategy','Social Media Management','CRM (Salesforce/HubSpot)','Lead Generation','Negotiation','B2B Sales','Talent Acquisition','Employee Relations','Payroll Management'],
lawedu:['Legal Research','Contract Drafting','Litigation','Corporate Law','Curriculum Design','Classroom Management','Lesson Planning','Educational Technology','Guest Relations','Event Management','Culinary Arts','Front Office Operations']
};
const jobRoles=[
"Software Engineer","Software Developer","Full-Stack Developer","Frontend Developer","Backend Developer","Web Developer","React Developer","Angular Developer","Vue.js Developer","Next.js Developer","Node.js Developer","Python Developer","Java Developer","C++ Developer","C# / .NET Developer","Go (Golang) Developer","Rust Developer","PHP / Laravel Developer","Ruby on Rails Developer","Mobile App Developer","Android Developer","iOS Developer","Flutter Developer","React Native Developer",
"Data Scientist","Data Analyst","Business Intelligence Analyst","Data Engineer","Machine Learning Engineer","AI Engineer","Deep Learning Engineer","NLP Engineer","Computer Vision Engineer","MLOps Engineer","Generative AI Engineer","Prompt Engineer","Research Scientist","Quantitative Analyst","Statistician",
"Cloud Architect","Cloud Engineer","AWS Solutions Architect","Azure Cloud Engineer","Google Cloud Engineer","DevOps Engineer","Site Reliability Engineer (SRE)","Kubernetes Administrator","Platform Engineer","Release Engineer","System Administrator","Linux Administrator","Network Engineer",
"Cybersecurity Analyst","Information Security Engineer","Penetration Tester","Ethical Hacker","Security Architect","SOC Analyst","Cloud Security Engineer","Application Security Engineer",
"UI/UX Designer","Product Designer","UX Researcher","Graphic Designer","Visual Designer","Interaction Designer","Motion Designer","3D Artist","Game Developer","Unity Developer","Unreal Engine Developer",
"Product Manager","Associate Product Manager","Technical Product Manager","Project Manager","Scrum Master","Agile Coach","Business Analyst","Program Manager","Operations Manager","Management Consultant","Strategy Analyst",
"QA Engineer","Software Test Engineer","Automation Test Engineer","SDET","Performance Test Engineer",
"Database Administrator (DBA)","SQL Developer","ETL Developer","Blockchain Developer","Smart Contract Developer","Web3 Developer","Embedded Systems Engineer","Firmware Engineer","IoT Engineer","Robotics Engineer","VLSI Design Engineer","Hardware Engineer",
"Mechanical Engineer","Civil Engineer","Electrical Engineer","Electronics Engineer","Chemical Engineer","Aerospace Engineer","Biomedical Engineer",
"Digital Marketing Specialist","SEO Specialist","Content Strategist","Social Media Manager","Growth Marketer","Performance Marketer","Sales Engineer","Account Executive","Business Development Associate","HR Specialist","Talent Acquisition Recruiter",
"Financial Analyst","Investment Banking Analyst","Accountant","Chartered Accountant","Risk Analyst","Supply Chain Analyst",
"Software Engineering Intern","Data Science Intern","Web Development Intern","UI/UX Design Intern","Graduate Trainee Engineer","Fresher / Entry-Level"
];
