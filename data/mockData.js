// Mock Market Data — Simulating 2026 Global Job Market
// Last Updated: 2026-01-02

const mockData = {
    "Technology": {
        outlook: "Positive",
        growth: 14.5,
        demandLevel: "High",
        defaultTrends: [
            { title: "AI Agent Ecosystems", summary: "Shift from copilots to fully autonomous agentic workflows standardizing in enterprise." },
            { title: "Post-Quantum Cryptography", summary: "NIST standards adoption driving massive demand for security overhauls." },
            { title: "Green Computing", summary: "Sustainability metrics becoming a core KPI for cloud architecture." },
            { title: "Edge AI", summary: "Processing on device is becoming the norm for privacy and speed." }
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
        skills: ["Rust", "PyTorch 3.0", "Quantum SDKs", "Agentic AI Frameworks", "Kubernetes Native", "GraphQL", "WebAssembly"]
    },
    "Financial Services": {
        outlook: "Neutral",
        growth: 4.8,
        demandLevel: "Medium",
        defaultTrends: [
            { title: "DeFi Regulation", summary: "Global frameworks stabilizing decentralized finance integration." },
            { title: "AI in Risk Assessment", summary: "Real-time algorithmic auditing becoming mandatory." },
            { title: "CBDC Rollouts", summary: "Central Bank Digital Currencies reshaping payment gateways." }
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
        skills: ["Smart Contracts", "Algorithmic Trading", "Regulatory Tech (RegTech)", "Blockchain Forensics", "Ethical AI Audit", "Financial Modeling"]
    },
    "Healthcare Life Sciences": {
        outlook: "Positive",
        growth: 9.8,
        demandLevel: "High",
        defaultTrends: [
            { title: "Personalized Medicine", summary: "Genomics-driven treatment plans becoming standard." },
            { title: "Telehealth 2.0", summary: "Integration of AR/VR for remote diagnostics." },
            { title: "AI Drug Discovery", summary: "Generative AI shortening clinical trial phases by 40%." }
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
        skills: ["Bioinformatics", "CRISPR Tech", "Telemedicine Platforms", "Regulatory Compliance (FDA AI)", "Health Data Privacy", "Clinical Data Management"]
    },
    "Manufacturing & Industrial": {
        outlook: "Neutral",
        growth: 3.5,
        demandLevel: "Medium",
        defaultTrends: [
            { title: "Industry 5.0", summary: "Human-robot collaboration (Cobots) taking center stage." },
            { title: "Digital Twins", summary: "Virtual replication of factories for predictive maintenance." },
            { title: "Sustainable Manufacturing", summary: "Circular economy principles driving process redesign." }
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
        skills: ["PLC Programming", "Six Sigma Black Belt", "CAD/CAM", "IoT Integration", "Supply Chain Analytics"]
    },
    "Retail & Consumer": {
        outlook: "Positive",
        growth: 5.2,
        demandLevel: "Medium",
        defaultTrends: [
            { title: "Hyper-Personalization", summary: "AI tailoring shopping experiences in real-time." },
            { title: "Phygital Retail", summary: "Seamless blending of physical stores and digital touchpoints." },
            { title: "Social Commerce", summary: "Direct purchasing through social media platforms booming." }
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
        skills: ["SEO/SEM", "Data Analytics", "UX/UI Design", "CRM Software", "Inventory Forecasting"]
    },
    "Energy & Utilities": {
        outlook: "Positive",
        growth: 8.1,
        demandLevel: "High",
        defaultTrends: [
            { title: "Grid Modernization", summary: "Smart grids managing decentralized renewable sources." },
            { title: "Hydrogen Economy", summary: "Green hydrogen becoming a viable fuel source." },
            { title: "Carbon Capture", summary: "CCUS technologies reaching commercial viability." }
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
        skills: ["Power Systems Analysis", "Environmental Impact Assessment", "Energy Policy", "SCADA Systems", "Renewable Tech"]
    },
    "Education & Training": {
        outlook: "Neutral",
        growth: 4.0,
        demandLevel: "Medium",
        defaultTrends: [
            { title: "Micro-Credentialing", summary: "Shift from degrees to skill-based verifications." },
            { title: "Immersive Learning", summary: "VR/AR classrooms for vocational training." },
            { title: "AI Tutors", summary: "Personalized 1:1 instruction scaling globally." }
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
        skills: ["Learning Management Systems (LMS)", "Gamification", "Adult Learning Theory", "Educational Data Mining", "Video Production"]
    },
    "Professional Services": {
        outlook: "Positive",
        growth: 6.5,
        demandLevel: "Medium",
        defaultTrends: [
            { title: "AI Governance", summary: "Consulting on ethical and legal AI implementation." },
            { title: "Remote Work Strategy", summary: "Optimizing organizational structures for distributed teams." },
            { title: "ESG Consulting", summary: "Environmental, Social, and Governance compliance driving business." }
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
        skills: ["Strategic Planning", "Change Management", "Data Analysis", "Client Relationship Management", "Project Management"]
    },
    "Telecommunications & Logistics": {
        outlook: "Positive",
        growth: 7.2,
        demandLevel: "High",
        defaultTrends: [
            { title: "6G Research", summary: "Early stage development of terahertz frequency networks." },
            { title: "Autonomous Logistics", summary: "Drone and droid delivery scaling in urban centers." },
            { title: "Space-Based Internet", summary: "LEO satellite constellations expanding global coverage." }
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
        skills: ["Network Security", "RF Engineering", "Logistics Software", "Data Analysis", "IoT Protocols"]
    },
    // Fallback
    "default": {
        outlook: "Neutral",
        growth: 3.0,
        demandLevel: "Low",
        defaultTrends: [
            { title: "Digital Literacy", summary: "Basic digital skills becoming universal requirements." },
            { title: "Soft Skills Focus", summary: "Communication and empathy valued over task execution." }
        ],
        roles: {
            "Specialist": { mean: 90000, median: 80000, max: 110000 }
        },
        skills: ["Adaptability", "Communication", "Teamwork"]
    }
};

module.exports = mockData;
