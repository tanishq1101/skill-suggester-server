// Mock Market Data — Simulating 2026 Global Job Market
// Last Updated: 2026-04-01

const mockData = {
    "Technology": {
        outlook: "Positive",
        growth: 14.5,
        demandLevel: "High",
        avgSalary: 158000,
        jobOpenings: 420000,
        defaultTrends: [
            { title: "AI Agent Ecosystems", summary: "Shift from copilots to fully autonomous agentic workflows standardizing in enterprise.", hot: true },
            { title: "Post-Quantum Cryptography", summary: "NIST standards adoption driving massive demand for security overhauls.", hot: false },
            { title: "Green Computing", summary: "Sustainability metrics becoming a core KPI for cloud architecture.", hot: false },
            { title: "Edge AI", summary: "Processing on device is becoming the norm for privacy and speed.", hot: true },
            { title: "Platform Engineering", summary: "Internal developer platforms (IDPs) replacing bespoke infrastructure scripts.", hot: true }
        ],
        roles: {
            "AI/ML Engineer": { mean: 175000, median: 160000, max: 310000 },
            "Cybersecurity Analyst": { mean: 135000, median: 125000, max: 210000 },
            "Full-Stack Developer": { mean: 140000, median: 128000, max: 220000 },
            "Cloud Engineer": { mean: 155000, median: 142000, max: 245000 },
            "DevOps Engineer": { mean: 148000, median: 138000, max: 230000 },
            "Data Scientist": { mean: 162000, median: 155000, max: 275000 },
            "Software Architect": { mean: 185000, median: 170000, max: 320000 },
            "Blockchain Developer": { mean: 160000, median: 150000, max: 260000 }
        },
        skills: ["Rust", "PyTorch 3.0", "Quantum SDKs", "Agentic AI Frameworks", "Kubernetes Native", "GraphQL", "WebAssembly"],
        certifications: ["AWS Solutions Architect", "Google Professional Cloud Architect", "CKA (Kubernetes)", "CISSP"],
        learningPath: {
            beginner: ["Python", "JavaScript", "SQL", "Git"],
            intermediate: ["React.js", "Node.js", "Docker", "REST API Design"],
            advanced: ["Kubernetes", "Machine Learning", "Microservices Architecture", "CI/CD"]
        },
        companiesHiring: ["Google", "Microsoft", "Stripe", "Cloudflare", "OpenAI", "Anthropic"]
    },
    "Financial Services": {
        outlook: "Neutral",
        growth: 4.8,
        demandLevel: "Medium",
        avgSalary: 140000,
        jobOpenings: 180000,
        defaultTrends: [
            { title: "DeFi Regulation", summary: "Global frameworks stabilizing decentralized finance integration.", hot: false },
            { title: "AI in Risk Assessment", summary: "Real-time algorithmic auditing becoming mandatory.", hot: true },
            { title: "CBDC Rollouts", summary: "Central Bank Digital Currencies reshaping payment gateways.", hot: true },
            { title: "Embedded Finance", summary: "Financial products natively integrated into non-finance apps.", hot: true }
        ],
        roles: {
            "Investment Banking": { mean: 190000, median: 170000, max: 450000 },
            "FinTech Development": { mean: 155000, median: 145000, max: 260000 },
            "Financial Analysis": { mean: 105000, median: 95000, max: 160000 },
            "Risk Management": { mean: 125000, median: 115000, max: 195000 },
            "Compliance Officer": { mean: 110000, median: 98000, max: 175000 },
            "Wealth Management": { mean: 120000, median: 105000, max: 280000 },
            "Corporate Finance": { mean: 135000, median: 120000, max: 220000 },
            "Treasury Management": { mean: 125000, median: 110000, max: 190000 }
        },
        skills: ["Smart Contracts", "Algorithmic Trading", "RegTech (Regulatory Technology)", "Blockchain Forensics", "ESG Investing", "Financial Modeling"],
        certifications: ["CFA", "FRM", "CPA", "CAIA"],
        learningPath: {
            beginner: ["Accounting", "Financial Modeling", "Excel / Data Analysis"],
            intermediate: ["Risk Management", "Investment Analysis", "Regulatory Compliance"],
            advanced: ["Algorithmic Trading", "FinTech", "Derivatives & Options"]
        },
        companiesHiring: ["Goldman Sachs", "JPMorgan", "BlackRock", "Stripe", "Plaid", "Revolut"]
    },
    "Healthcare Life Sciences": {
        outlook: "Positive",
        growth: 9.8,
        demandLevel: "High",
        avgSalary: 105000,
        jobOpenings: 310000,
        defaultTrends: [
            { title: "Personalized Medicine", summary: "Genomics-driven treatment plans becoming standard.", hot: true },
            { title: "Telehealth 2.0", summary: "Integration of AR/VR for remote diagnostics.", hot: false },
            { title: "AI Drug Discovery", summary: "Generative AI shortening clinical trial phases by 40%.", hot: true },
            { title: "Wearable Health Monitoring", summary: "Consumer devices achieving clinical-grade accuracy.", hot: true }
        ],
        roles: {
            "Biomedical Engineering": { mean: 110000, median: 100000, max: 160000 },
            "Clinical Research": { mean: 95000, median: 85000, max: 140000 },
            "Medical Lab Tech": { mean: 75000, median: 68000, max: 105000 },
            "Dietetics/Nutrition": { mean: 78000, median: 72000, max: 110000 },
            "Biotechnology": { mean: 115000, median: 105000, max: 180000 },
            "Public Health": { mean: 90000, median: 82000, max: 145000 },
            "Pharmaceutical R&D": { mean: 125000, median: 110000, max: 195000 },
            "Operation Theatre Tech": { mean: 70000, median: 62000, max: 95000 }
        },
        skills: ["Bioinformatics", "CRISPR Gene Editing", "Telehealth", "Pharmacovigilance", "Clinical Data Management", "Electronic Health Records (EHR)"],
        certifications: ["CCRA", "PMP Healthcare", "CPHIMS", "RAC"],
        learningPath: {
            beginner: ["Clinical Research", "Medical Imaging", "Telehealth"],
            intermediate: ["Bioinformatics", "Clinical Data Management", "Pharmacovigilance"],
            advanced: ["CRISPR Gene Editing", "Electronic Health Records (EHR)", "AI Drug Discovery"]
        },
        companiesHiring: ["Pfizer", "Moderna", "Epic Systems", "Illumina", "Abbott", "Roche"]
    },
    "Manufacturing & Industrial": {
        outlook: "Neutral",
        growth: 3.5,
        demandLevel: "Medium",
        avgSalary: 105000,
        jobOpenings: 210000,
        defaultTrends: [
            { title: "Industry 5.0", summary: "Human-robot collaboration (Cobots) taking center stage.", hot: true },
            { title: "Digital Twins", summary: "Virtual replication of factories for predictive maintenance.", hot: true },
            { title: "Sustainable Manufacturing", summary: "Circular economy principles driving process redesign.", hot: false },
            { title: "Smart Factory IoT", summary: "Real-time sensor networks optimizing production lines.", hot: false }
        ],
        roles: {
            "Industrial Automation": { mean: 115000, median: 105000, max: 165000 },
            "Supply Chain Management": { mean: 110000, median: 98000, max: 175000 },
            "Quality Engineering": { mean: 95000, median: 88000, max: 140000 },
            "Robotics Engineering": { mean: 130000, median: 120000, max: 190000 },
            "Lean Manufacturing": { mean: 105000, median: 95000, max: 155000 },
            "Product Design": { mean: 100000, median: 92000, max: 160000 },
            "Process Engineering": { mean: 108000, median: 99000, max: 158000 },
            "Additive Manufacturing": { mean: 112000, median: 102000, max: 168000 }
        },
        skills: ["PLC Programming", "Six Sigma", "CAD / CAM", "IoT Protocols", "Supply Chain Management", "Digital Twins"],
        certifications: ["Six Sigma Black Belt", "PMI-ACP", "CPIM", "PLC Certification"],
        learningPath: {
            beginner: ["Supply Chain Management", "CAD / CAM", "Lean Manufacturing"],
            intermediate: ["Six Sigma", "Robotics Engineering", "PLC Programming"],
            advanced: ["Digital Twins", "Additive Manufacturing / 3D Printing", "Industrial AI"]
        },
        companiesHiring: ["Siemens", "GE", "Bosch", "Tesla", "3M", "Honeywell"]
    },
    "Retail & Consumer": {
        outlook: "Positive",
        growth: 5.2,
        demandLevel: "Medium",
        avgSalary: 92000,
        jobOpenings: 295000,
        defaultTrends: [
            { title: "Hyper-Personalization", summary: "AI tailoring shopping experiences in real-time.", hot: true },
            { title: "Phygital Retail", summary: "Seamless blending of physical stores and digital touchpoints.", hot: false },
            { title: "Social Commerce", summary: "Direct purchasing through social media platforms booming.", hot: true },
            { title: "Sustainable Retail", summary: "Consumers demanding transparent supply chains and eco-packaging.", hot: true }
        ],
        roles: {
            "E-commerce Management": { mean: 105000, median: 95000, max: 180000 },
            "Supply Chain Logistics": { mean: 92000, median: 85000, max: 145000 },
            "Digital Marketing": { mean: 98000, median: 88000, max: 160000 },
            "Merchandising": { mean: 85000, median: 75000, max: 130000 },
            "Customer Experience Design": { mean: 110000, median: 100000, max: 170000 },
            "Retail Analytics": { mean: 102000, median: 92000, max: 150000 },
            "Inventory Management": { mean: 78000, median: 70000, max: 115000 },
            "Omnichannel Retail": { mean: 108000, median: 98000, max: 165000 }
        },
        skills: ["SEO / SEM", "Data Analysis", "Customer Experience Design", "CRM Software", "Retail Analytics", "Omnichannel Strategy"],
        certifications: ["Google Analytics", "HubSpot Marketing", "Shopify Partner", "APICS CSCP"],
        learningPath: {
            beginner: ["Digital Marketing", "SEO / SEM", "E-commerce Management"],
            intermediate: ["CRM Software", "Retail Analytics", "Customer Experience Design"],
            advanced: ["Omnichannel Strategy", "Supply Chain Logistics", "Hyper-Personalization AI"]
        },
        companiesHiring: ["Amazon", "Shopify", "Walmart", "LVMH", "Nike", "Zara"]
    },
    "Energy & Utilities": {
        outlook: "Positive",
        growth: 8.1,
        demandLevel: "High",
        avgSalary: 118000,
        jobOpenings: 155000,
        defaultTrends: [
            { title: "Grid Modernization", summary: "Smart grids managing decentralized renewable sources.", hot: true },
            { title: "Hydrogen Economy", summary: "Green hydrogen becoming a viable fuel source.", hot: false },
            { title: "Carbon Capture", summary: "CCUS technologies reaching commercial viability.", hot: false },
            { title: "Battery Storage Scale-Up", summary: "Utility-scale storage enabling 24/7 renewable energy.", hot: true }
        ],
        roles: {
            "Renewable Energy Engineering": { mean: 118000, median: 108000, max: 175000 },
            "Energy Trading": { mean: 145000, median: 125000, max: 250000 },
            "Grid Management": { mean: 115000, median: 105000, max: 165000 },
            "Sustainable Energy Systems": { mean: 112000, median: 102000, max: 170000 },
            "Oil & Gas Operations": { mean: 135000, median: 120000, max: 210000 },
            "Nuclear Engineering": { mean: 140000, median: 130000, max: 195000 },
            "Energy Efficiency Consulting": { mean: 105000, median: 95000, max: 160000 },
            "Carbon Management": { mean: 110000, median: 100000, max: 165000 }
        },
        skills: ["Power Systems Analysis", "SCADA Systems", "Energy Storage Technologies", "Carbon Capture & Storage", "Renewable Energy Systems", "Energy Policy & Regulation"],
        certifications: ["LEED", "PE (Professional Engineer)", "NABCEP Solar Certification", "CEM"],
        learningPath: {
            beginner: ["Renewable Energy Systems", "Energy Policy & Regulation", "Power Systems Analysis"],
            intermediate: ["SCADA Systems", "Energy Storage Technologies", "Grid Management"],
            advanced: ["Carbon Capture & Storage", "Smart Grid Engineering", "Hydrogen Economy"]
        },
        companiesHiring: ["NextEra Energy", "Vestas", "Tesla Energy", "Shell", "EDF", "Orsted"]
    },
    "Education & Training": {
        outlook: "Neutral",
        growth: 4.0,
        demandLevel: "Medium",
        avgSalary: 88000,
        jobOpenings: 142000,
        defaultTrends: [
            { title: "Micro-Credentialing", summary: "Shift from degrees to skill-based verifications.", hot: true },
            { title: "Immersive Learning", summary: "VR/AR classrooms for vocational training.", hot: false },
            { title: "AI Tutors", summary: "Personalized 1:1 instruction scaling globally.", hot: true },
            { title: "Corporate Learning 2.0", summary: "Personalized upskilling as a competitive advantage.", hot: true }
        ],
        roles: {
            "EdTech Development": { mean: 125000, median: 115000, max: 185000 },
            "Instructional Design": { mean: 95000, median: 85000, max: 135000 },
            "Curriculum Development": { mean: 88000, median: 78000, max: 125000 },
            "Educational Leadership": { mean: 115000, median: 105000, max: 170000 },
            "Online Learning Platforms": { mean: 110000, median: 100000, max: 160000 },
            "Data Analytics in Education": { mean: 105000, median: 95000, max: 155000 },
            "Corporate Training": { mean: 100000, median: 90000, max: 150000 },
            "Special Education": { mean: 82000, median: 75000, max: 110000 }
        },
        skills: ["Learning Management Systems (LMS)", "Gamification", "Adult Learning Theory", "Educational Data Mining", "Instructional Design", "Educational Technology (EdTech)"],
        certifications: ["ATD CPTD", "CPLP", "PMI-ACP", "Google Educator"],
        learningPath: {
            beginner: ["Instructional Design", "Learning Management Systems (LMS)", "Curriculum Design"],
            intermediate: ["Educational Technology (EdTech)", "Gamification", "Adult Learning Theory"],
            advanced: ["Educational Data Mining", "AI-Powered Tutoring", "Immersive Learning Design"]
        },
        companiesHiring: ["Coursera", "edX", "Duolingo", "Pearson", "Khan Academy", "Byju's"]
    },
    "Professional Services": {
        outlook: "Positive",
        growth: 6.5,
        demandLevel: "Medium",
        avgSalary: 130000,
        jobOpenings: 192000,
        defaultTrends: [
            { title: "AI Governance Consulting", summary: "Consulting on ethical and legal AI implementation.", hot: true },
            { title: "Remote Work Strategy", summary: "Optimizing organizational structures for distributed teams.", hot: false },
            { title: "ESG Consulting", summary: "Environmental, Social, and Governance compliance driving business.", hot: true },
            { title: "Digital Transformation Acceleration", summary: "Post-AI wave demanding rapid enterprise re-architecting.", hot: true }
        ],
        roles: {
            "Management Consulting": { mean: 160000, median: 145000, max: 280000 },
            "IT Consulting": { mean: 135000, median: 125000, max: 210000 },
            "HR Consulting": { mean: 105000, median: 95000, max: 165000 },
            "Legal Services": { mean: 155000, median: 135000, max: 350000 },
            "Accounting/Audit": { mean: 100000, median: 90000, max: 180000 },
            "Marketing Strategy": { mean: 120000, median: 105000, max: 200000 },
            "Digital Transformation": { mean: 145000, median: 135000, max: 240000 },
            "Sustainability Consulting": { mean: 115000, median: 105000, max: 175000 }
        },
        skills: ["Management Consulting", "Change Management", "Data Analysis", "IT Consulting", "Sustainability Consulting", "HR Analytics"],
        certifications: ["CPA", "PMP", "SHRM-SCP", "CBAP"],
        learningPath: {
            beginner: ["Data Analysis", "Business Intelligence (BI)", "Project Management"],
            intermediate: ["IT Consulting", "Change Management", "Management Consulting"],
            advanced: ["Digital Transformation", "Sustainability Consulting", "Executive Coaching"]
        },
        companiesHiring: ["McKinsey", "Deloitte", "Accenture", "BCG", "PwC", "KPMG"]
    },
    "Telecommunications & Logistics": {
        outlook: "Positive",
        growth: 7.2,
        demandLevel: "High",
        avgSalary: 112000,
        jobOpenings: 178000,
        defaultTrends: [
            { title: "6G Research", summary: "Early stage development of terahertz frequency networks.", hot: false },
            { title: "Autonomous Logistics", summary: "Drone and droid delivery scaling in urban centers.", hot: true },
            { title: "Space-Based Internet", summary: "LEO satellite constellations expanding global coverage.", hot: true },
            { title: "Real-Time Supply Chain Visibility", summary: "AI + IoT achieving end-to-end logistics transparency.", hot: true }
        ],
        roles: {
            "Network Engineering": { mean: 115000, median: 105000, max: 165000 },
            "5G/6G Development": { mean: 140000, median: 130000, max: 210000 },
            "Supply Chain Optimization": { mean: 120000, median: 110000, max: 175000 },
            "Logistics Analytics": { mean: 105000, median: 95000, max: 150000 },
            "Telecom Cybersecurity": { mean: 135000, median: 125000, max: 200000 },
            "IoT Integration": { mean: 125000, median: 115000, max: 185000 },
            "Freight Management": { mean: 95000, median: 85000, max: 140000 },
            "Last-Mile Delivery": { mean: 85000, median: 75000, max: 120000 }
        },
        skills: ["5G Network Engineering", "Network Security", "RF Engineering", "IoT Protocols", "Logistics Software (TMS/WMS)", "Autonomous Systems"],
        certifications: ["CCNA", "CompTIA Network+", "Certified Supply Chain Professional", "CCNP"],
        learningPath: {
            beginner: ["5G Network Engineering", "Network Security", "IoT Protocols"],
            intermediate: ["RF Engineering", "Logistics Software (TMS/WMS)", "Supply Chain Optimization"],
            advanced: ["Autonomous Systems", "6G Architecture", "Space-Based Network Design"]
        },
        companiesHiring: ["Ericsson", "Nokia", "DHL", "FedEx", "Qualcomm", "Starlink"]
    },
    "Creative & Media": {
        outlook: "Positive",
        growth: 6.8,
        demandLevel: "Medium",
        avgSalary: 82000,
        jobOpenings: 238000,
        defaultTrends: [
            { title: "AI-Augmented Creative Tools", summary: "Midjourney, Sora, and Runway transforming production pipelines.", hot: true },
            { title: "Short-Form Video Dominance", summary: "TikTok, Reels, and Shorts reshaping content strategy.", hot: true },
            { title: "Immersive Storytelling", summary: "Spatial computing opening new narrative canvases.", hot: false },
            { title: "Creator Economy Maturation", summary: "Individual creators launching sustainable media businesses.", hot: true }
        ],
        roles: {
            "Graphic Designer": { mean: 75000, median: 68000, max: 115000 },
            "Video Producer": { mean: 82000, median: 74000, max: 135000 },
            "UX/UI Designer": { mean: 110000, median: 100000, max: 165000 },
            "Brand Strategist": { mean: 95000, median: 85000, max: 150000 },
            "Motion Designer": { mean: 90000, median: 80000, max: 140000 },
            "Content Director": { mean: 105000, median: 95000, max: 170000 },
            "3D Artist": { mean: 88000, median: 78000, max: 140000 },
            "Copywriter / Content Strategist": { mean: 78000, median: 70000, max: 120000 }
        },
        skills: ["UI Design", "Motion Graphics", "Brand Strategy", "Video Editing", "Copywriting", "3D Modeling"],
        certifications: ["Adobe Certified Professional", "Google UX Design Certificate", "HubSpot Content Marketing", "Coursera Brand Management"],
        learningPath: {
            beginner: ["Graphic Design", "Copywriting", "Photography"],
            intermediate: ["UI Design", "Video Editing", "UX Writing"],
            advanced: ["Motion Graphics", "Brand Strategy", "3D Modeling"]
        },
        companiesHiring: ["Netflix", "Adobe", "Disney", "Spotify", "Canva", "Figma"]
    },
    "Government & Public Sector": {
        outlook: "Neutral",
        growth: 2.1,
        demandLevel: "Low",
        avgSalary: 78000,
        jobOpenings: 195000,
        defaultTrends: [
            { title: "GovTech Modernization", summary: "Legacy IT replacement driving procurement of cloud-first solutions.", hot: true },
            { title: "Open Data Initiatives", summary: "Governments requiring transparent public data accessibility.", hot: false },
            { title: "Digital Identity Programs", summary: "National digital ID frameworks protecting citizen data.", hot: true },
            { title: "Cybersecurity for Critical Infrastructure", summary: "State-sponsored attacks making federal cyber mandates inevitable.", hot: true }
        ],
        roles: {
            "Policy Analyst": { mean: 80000, median: 72000, max: 118000 },
            "Public Administrator": { mean: 75000, median: 68000, max: 110000 },
            "GIS Analyst": { mean: 85000, median: 78000, max: 130000 },
            "Grant Writer": { mean: 68000, median: 60000, max: 98000 },
            "Urban Planner": { mean: 82000, median: 74000, max: 120000 },
            "IT Specialist (Federal)": { mean: 105000, median: 95000, max: 155000 },
            "Intelligence Analyst": { mean: 98000, median: 88000, max: 145000 },
            "Procurement Officer": { mean: 78000, median: 70000, max: 110000 }
        },
        skills: ["Policy Analysis", "GIS & Spatial Analysis", "Grant Writing", "Public Administration", "Urban Planning", "Cybersecurity for Government"],
        certifications: ["PMP", "CompTIA Security+", "AICP (Urban Planning)", "Certified Government Financial Manager"],
        learningPath: {
            beginner: ["Public Administration", "Policy Analysis", "Grant Writing"],
            intermediate: ["GIS & Spatial Analysis", "Urban Planning", "Cybersecurity for Government"],
            advanced: ["Digital Governance", "Intelligence Analysis", "Public Sector AI Implementation"]
        },
        companiesHiring: ["USDS", "GSA", "Palantir", "Leidos", "Booz Allen Hamilton", "SAIC"]
    },
    "Real Estate & Construction": {
        outlook: "Positive",
        growth: 5.5,
        demandLevel: "Medium",
        avgSalary: 98000,
        jobOpenings: 165000,
        defaultTrends: [
            { title: "PropTech Revolution", summary: "AI-powered valuation, virtual tours, and smart building management.", hot: true },
            { title: "Sustainable Construction", summary: "Net-zero building codes becoming law in major markets.", hot: true },
            { title: "Modular Construction", summary: "Off-site prefabrication cutting project timelines by 30%.", hot: false },
            { title: "Real Estate Tokenization", summary: "Blockchain enabling fractional property ownership.", hot: false }
        ],
        roles: {
            "Real Estate Agent": { mean: 88000, median: 72000, max: 250000 },
            "Property Developer": { mean: 130000, median: 115000, max: 300000 },
            "Construction Project Manager": { mean: 110000, median: 100000, max: 165000 },
            "BIM Specialist": { mean: 95000, median: 85000, max: 140000 },
            "Facility Manager": { mean: 85000, median: 76000, max: 125000 },
            "Real Estate Analyst": { mean: 98000, median: 88000, max: 150000 },
            "Sustainable Architect": { mean: 105000, median: 95000, max: 160000 },
            "Property Manager": { mean: 78000, median: 70000, max: 115000 }
        },
        skills: ["Real Estate Valuation", "BIM (Building Information Modeling)", "Construction Project Management", "Property Investment Analysis", "Sustainable Architecture", "Facility Management"],
        certifications: ["PMP Construction", "LEED AP", "CCM", "CCIM"],
        learningPath: {
            beginner: ["Real Estate Valuation", "Property Investment Analysis", "Facility Management"],
            intermediate: ["BIM (Building Information Modeling)", "Construction Project Management", "Sustainable Architecture"],
            advanced: ["PropTech Integration", "Real Estate Tokenization", "Net-Zero Building Design"]
        },
        companiesHiring: ["CBRE", "JLL", "Zillow", "WeWork", "Keller Williams", "Bechtel"]
    },
    // Fallback
    "default": {
        outlook: "Neutral",
        growth: 3.0,
        demandLevel: "Low",
        avgSalary: 65000,
        jobOpenings: 50000,
        defaultTrends: [
            { title: "Digital Literacy", summary: "Basic digital skills becoming universal requirements.", hot: false },
            { title: "Soft Skills Focus", summary: "Communication and empathy valued over task execution.", hot: false }
        ],
        roles: {
            "Specialist": { mean: 90000, median: 80000, max: 110000 }
        },
        skills: ["Adaptability", "Communication", "Teamwork"],
        certifications: [],
        learningPath: { beginner: ["Communication", "Data Analysis"], intermediate: ["Project Management"], advanced: ["Leadership & Team Management"] },
        companiesHiring: []
    }
};

module.exports = mockData;
