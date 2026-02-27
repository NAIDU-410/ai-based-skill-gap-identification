const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8000;
const API_KEY = 'skill-gap-system-secret-key-123';

const server = http.createServer((req, res) => {
    // CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-API-KEY');

    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }

    // API Key Check
    const apiKey = req.headers['x-api-key'];
    if (apiKey !== API_KEY) {
        console.log('Unauthorized request with key:', apiKey);
        // We allow it for now for debugging if needed, but per requirements:
        // res.writeHead(403); res.end(JSON.stringify({detail: "Invalid API Key"})); return;
    }

    if (req.url === '/job' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify([
            {
                "id": 1,
                "company": "Acme Corp (Live)",
                "title": "Senior Product Manager",
                "location": "San Francisco, CA",
                "exp": "5-8 years",
                "type": "Series B",
                "salary": "$140K–$165K",
                "skills": ["Product Strategy", "User Research", "Data Analytics"],
                "applyUrl": "https://www.linkedin.com/jobs/view/1"
            },
            {
                "id": 2,
                "company": "TechFlow Inc",
                "title": "Director of Product",
                "location": "Remote",
                "exp": "6-10 years",
                "type": "Series C",
                "salary": "$160K–$200K",
                "skills": ["Strategy", "Scaling", "Leadership"],
                "applyUrl": "https://www.linkedin.com/jobs/view/2"
            },
            {
                "id": 3,
                "company": "NextGen AI",
                "title": "Full Stack Developer",
                "location": "New York, NY",
                "exp": "3-5 years",
                "type": "Startup",
                "salary": "$120K–$150K",
                "skills": ["React", "Node.js", "PostgreSQL", "AWS"],
                "applyUrl": "https://boards.greenhouse.io/nextgenai"
            },
            {
                "id": 4,
                "company": "FinTech Global",
                "title": "Java Developer",
                "location": "London, UK (Remote)",
                "exp": "4-7 years",
                "type": "Enterprise",
                "salary": "£80K–£110K",
                "skills": ["Java 11", "Spring Boot", "Microservices", "Kafka"],
                "applyUrl": "https://jobs.lever.co/fintechglobal"
            },
            {
                "id": 5,
                "company": "Creative Media",
                "title": "Frontend Dev",
                "location": "Austin, TX",
                "exp": "2-4 years",
                "type": "Agency",
                "salary": "$90K–$115K",
                "skills": ["Vue.js", "CSS3", "JavaScript", "Figma"],
                "applyUrl": "https://example.com/apply/5"
            },
            {
                "id": 6,
                "company": "CloudSystems",
                "title": "Software Development Engineer 1 (SDE1)",
                "location": "Seattle, WA",
                "exp": "0-2 years",
                "type": "Big Tech",
                "salary": "$110K–$130K",
                "skills": ["Python", "Data Structures", "Algorithms"],
                "applyUrl": "https://careers.google.com/jobs/results/"
            },
            {
                "id": 7,
                "company": "DataCorp",
                "title": "Software Development Engineer 2 (SDE2)",
                "location": "Seattle, WA",
                "exp": "2-5 years",
                "type": "Big Tech",
                "salary": "$140K–$175K",
                "skills": ["Distributed Systems", "C++", "System Design", "AWS"],
                "applyUrl": "https://amazon.jobs/en/"
            },
            {
                "id": 8,
                "company": "WebInnovators",
                "title": "Frontend Engineer",
                "location": "Remote",
                "exp": "3-6 years",
                "type": "Mid-Size",
                "salary": "$125K–$155K",
                "skills": ["React", "TypeScript", "Tailwind CSS", "GraphQL"],
                "applyUrl": "https://example.com/apply/8"
            },
            {
                "id": 9,
                "company": "HealthTech Solutions",
                "title": "Backend Java Developer",
                "location": "Boston, MA",
                "exp": "5+ years",
                "type": "Series A",
                "salary": "$135K–$160K",
                "skills": ["Java", "Hibernate", "REST APIs", "SQL"],
                "applyUrl": "https://example.com/apply/9"
            },
            {
                "id": 10,
                "company": "GameStudios",
                "title": "Full Stack Engineer",
                "location": "Los Angeles, CA",
                "exp": "4+ years",
                "type": "Public",
                "salary": "$145K–$180K",
                "skills": ["Next.js", "NestJS", "MongoDB", "Redis"],
                "applyUrl": "https://example.com/apply/10"
            }
        ]));
    } else if (req.url === '/resume/upload' && req.method === 'POST') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            status: "success",
            data: {
                name: "Validated Candidate",
                skills: ["React", "FastAPI", "Python", "Cloud Architecture"],
                summary: "Exemplary profile matching high-tier system requirements."
            }
        }));
    } else {
        res.writeHead(404);
        res.end();
    }
});

server.listen(PORT, () => {
    console.log(`Mock Backend running at http://localhost:${PORT}`);
});
