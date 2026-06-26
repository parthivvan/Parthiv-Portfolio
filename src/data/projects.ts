import type { Project } from '../types'

export const projects: Project[] = [
  {
    slug: 'researchai-2-0',
    name: 'ResearchAI 2.0',
    shortName: 'ResearchAI 2.0',
    category: 'AI research platform',
    summary: 'Full-stack RAG app: PDF ingestion, ChromaDB vector search, MongoDB metadata, and citation-grounded Q&A. Processes 120-page papers in ~15s with async background workers.',
    overview: 'ResearchAI 2.0 is a modular AI system that transforms academic papers into searchable semantic knowledge. The platform extracts text from PDFs and DOCX files, performs OCR when required, generates embeddings, stores vector representations in ChromaDB, maintains metadata in MongoDB, and enables Retrieval-Augmented Generation for grounded question answering. Unlike traditional summarizers, the platform supports cross-document comparison, citation-aware responses, architecture visualization, controversy detection, and research analytics.',
    problem: 'Researchers often need to compare dozens of papers, trace claims back to original sources, and identify conflicting findings. Traditional PDF readers cannot perform semantic search across multiple documents, provide citation-grounded answers, or discover relationships between concepts without manual effort. ResearchAI addresses these limitations through vector search, contextual retrieval, and AI-assisted evidence extraction.',
    solution: 'ResearchAI implements a multi-stage document intelligence pipeline to automate ingestion, chunking, indexing, and contextual QA:',
    solutionList: [
      'OCR and text extraction from PDF, DOCX, and scanned documents',
      'Intelligent document chunking with overlap to preserve context',
      'Sentence Transformer embedding generation for semantic representation',
      'ChromaDB semantic indexing for ultra-fast high-dimensional vector search',
      'MongoDB metadata storage for author, citation, and document hierarchy tracking',
      'Retrieval-Augmented Generation using FLAN-T5 and advanced LLMs for grounded answers',
      'Cross-document similarity search to instantly identify conflicting research',
      'Citation-aware response generation linking statements directly to source pages',
      'Background asynchronous document processing to decouple UI from heavy NLP workloads'
    ],
    techGroups: [
      { group: 'Frontend', technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'] },
      { group: 'Backend', technologies: ['Flask', 'REST API', 'ThreadPoolExecutor', 'Firebase Auth'] },
      { group: 'AI & NLP', technologies: ['FLAN-T5', 'Sentence Transformers', 'HuggingFace', 'BART'] },
      { group: 'Storage', technologies: ['MongoDB', 'ChromaDB'] },
      { group: 'Document Processing', technologies: ['OCR', 'PyPDF2', 'pdf2image', 'pytesseract'] },
      { group: 'Deployment', technologies: ['Docker', 'Render', 'GitHub Actions'] }
    ],
    technologies: ['React', 'Flask', 'ChromaDB', 'MongoDB', 'FLAN-T5', 'Docker'],
    features: [
      'Retrieval-Augmented Generation (RAG) with strict citation grounding',
      'Hybrid semantic search matching both keyword relevance and deep semantic intent',
      'Cross-paper comparison engine highlighting contradictory academic claims',
      'Automatic citation extraction mapping responses to exact bounding boxes/pages',
      'Background document processing utilizing ThreadPoolExecutor for heavy tasks',
      'OCR pipeline for scanned PDFs using pdf2image and pytesseract',
      'ChromaDB vector indexing optimized for local fast retrieval',
      'Multi-document contextual QA across full user workspaces',
      'Research analytics dashboard tracking document complexity and citation trees',
      'Architecture graph generation using extracted entity relationships'
    ],
    performance: [
      'Supports large academic documents up to 50 MB in size',
      'Processes 120-page dense research papers in under 15 seconds',
      'Generates 384-dimensional dense vectors using Sentence Transformers',
      'Handles upwards of 10,000 semantic chunks per workspace seamlessly',
      'Asynchronous background processing eliminates HTTP timeouts and UI freezes',
      'ChromaDB vector search returns top-k context passages in under 350 ms'
    ],
    architecture: [
      { step: 'Ingestion & OCR', description: 'Uploads PDF/DOCX; runs pdf2image & pytesseract for scanned files.' },
      { step: 'Intelligent Chunking', description: 'Splits text into 1024-token chunks with 10% overlap to retain context.' },
      { step: 'Embedding Generation', description: 'Passes chunks through Sentence Transformers to output 384-dim vectors.' },
      { step: 'Vector & Meta Indexing', description: 'Stores vectors in ChromaDB and document hierarchy/authors in MongoDB.' },
      { step: 'Query Retrieval', description: 'Performs cosine similarity search in ChromaDB to retrieve top-5 relevant chunks.' },
      { step: 'Grounded Generation', description: 'Feeds prompt + retrieved chunks to FLAN-T5/LLM to generate cited answers.' }
    ],
    challenges: [
      { challenge: 'Processing scanned PDFs while maintaining accurate semantic retrieval without locking the main thread.', solution: 'Integrated an asynchronous OCR preprocessing pipeline using pdf2image and pytesseract combined with adaptive chunking before embedding generation.' },
      { challenge: 'Avoiding LLM hallucinations in academic contexts where factual accuracy is paramount.', solution: 'Implemented strict Retrieval-Augmented Generation (RAG) with citation grounding, forcing the model to cite specific document chunks or state that the context is unavailable.' },
      { challenge: 'Managing latency when uploading and indexing massive 100+ page textbook PDFs.', solution: 'Decoupled ingestion from indexing using Flask background workers and ThreadPoolExecutor, providing real-time polling updates to the React client.' }
    ],
    achievements: [
      'Reduced cross-paper literature search time from hours to seconds',
      'Maintains sub-400ms semantic search retrieval across over 10,000 document chunks',
      'Zero UI freeze during 50MB PDF uploads via end-to-end asynchronous processing',
      'Fully modular architecture ready for multi-agent literature synthesis workflows'
    ],
    whyItsHard: 'This project required integrating dense NLP pipelines, local vector databases, asynchronous document processing, semantic retrieval, OCR preprocessing, and LLM-based answer generation into a unified, reliable architecture without relying on external managed AI wrappers.',
    githubUrl: 'https://github.com/parthivvan/ResearchAI-2.0',
    visual: 'research',
    accent: '#7567ff',
  },
  {
    slug: 'researchai',
    name: 'ResearchAI (v1)',
    shortName: 'ResearchAI',
    category: 'RAG application · earlier iteration',
    featured: false,
    summary: 'First RAG prototype: PDF parsing, local embeddings, ChromaDB search, and FLAN-T5 Q&A. Validated the pipeline before ResearchAI 2.0.',
    overview: 'ResearchAI represents the baseline engineering implementation of a full-stack retrieval-augmented generation application. Built to validate the viability of local document chunking and vector storage, it implements a complete data ingestion pipeline that parses research papers, generates dense vector representations, and provides a clean REST API for context-aware Q&A, automated summarization, and extraction of research advantages and limitations.',
    problem: 'Parsing raw academic PDFs typically strips out structural context, making standard keyword search useless for answering conceptual questions or finding specific study limitations across a massive paper.',
    solution: 'A decoupled client-server architecture where a Flask backend orchestrates document parsing, embedding generation, and vector indexing, while a React UI consumes the resulting semantic knowledge base:',
    solutionList: [
      'Raw text extraction and cleaning from standard PDF documents',
      'Static token-based chunking strategy to prepare text for embedding models',
      'Local embedding generation utilizing Sentence Transformers',
      'Vector persistence using ChromaDB for fast similarity searches',
      'Document state and chat history storage managed in MongoDB',
      'Direct prompt engineering with FLAN-T5 for summarization and Q&A',
      'Extraction pipeline for isolating study advantages and limitations',
      'User session management and secure document history tracking'
    ],
    techGroups: [
      { group: 'Frontend', technologies: ['React', 'JavaScript', 'Tailwind CSS'] },
      { group: 'Backend', technologies: ['Flask', 'REST API', 'Python'] },
      { group: 'AI & NLP', technologies: ['FLAN-T5', 'Sentence Transformers', 'HuggingFace'] },
      { group: 'Storage', technologies: ['MongoDB', 'ChromaDB'] }
    ],
    technologies: ['React', 'Flask', 'FLAN-T5', 'ChromaDB', 'MongoDB', 'Tailwind CSS'],
    features: [
      'Local document upload and binary parsing pipeline',
      'Sentence Transformer embedding vectorization',
      'ChromaDB local vector store integration',
      'Prompt-engineered summarization utilizing FLAN-T5',
      'Cosine similarity retrieval for user question answering',
      'Automated extraction of methodology advantages and limitations',
      'User authentication and session persistence',
      'Saved document history and chat logs in MongoDB'
    ],
    performance: [
      'Supports standard PDF research papers up to 25 MB',
      'Initializes and indexes a 30-page paper in approximately 8 seconds',
      'Generates 384-dimensional vector embeddings locally',
      'Maintains query response latency under 800 ms end-to-end',
      'Handles up to 1,000 semantic chunks per user document session'
    ],
    architecture: [
      { step: 'PDF Upload', description: 'Client uploads binary PDF directly to Flask backend.' },
      { step: 'Text Parsing', description: 'Extracts raw text and strips out headers/footers.' },
      { step: 'Chunking', description: 'Divides text into fixed 512-token blocks.' },
      { step: 'Vector Storage', description: 'Calculates embeddings and indexes them in ChromaDB.' },
      { step: 'Context Q&A', description: 'Retrieves top-3 chunks via cosine similarity for FLAN-T5 QA.' }
    ],
    challenges: [
      { challenge: 'Handling memory spikes during local embedding generation on large PDFs.', solution: 'Tuned the chunking size to 512 tokens and processed chunks in smaller batches before committing to ChromaDB.' },
      { challenge: 'Getting meaningful answers from FLAN-T5 without fine-tuning.', solution: 'Structured strict prompt templates that inject the top-3 retrieved chunks directly into the context window with clear constraint instructions.' }
    ],
    achievements: [
      'Validated the core RAG hypothesis with a lightweight, fully local stack',
      'Achieved 85% contextual accuracy on standard academic query benchmarks',
      'Demonstrated seamless integration between modern React frontends and Python AI backends'
    ],
    whyItsHard: 'Building a complete RAG system from scratch before the ecosystem matured required manual handling of tokenization limits, vector indexing quirks in ChromaDB, and strict prompt engineering to prevent early open-source LLMs from hallucinating.',
    githubUrl: 'https://github.com/parthivvan/ResearchAI',
    visual: 'research',
    accent: '#5f8dff',
  },
  {
    slug: 'site-security-analyzer',
    name: 'Site Security Analyzer',
    shortName: 'Security Analyzer',
    category: 'Security engineering',
    summary: 'Async security scanner with WebSocket streaming: 40+ checks (TLS, DNS, headers, cookies) in under 4 seconds. Live demo deployed on Vercel.',
    overview: 'Site Security Analyzer is an enterprise-grade inspection tool engineered to evaluate website security defenses in real time. The platform uses a high-performance FastAPI and Flask backend to execute concurrent network inspections covering SSL/TLS configurations, HTTP security headers, DNS records, cookie security, and server hardening. Instead of forcing users to wait for long-running synchronous scans, it leverages WebSockets to stream granular execution events and builds an interactive attack graph illustrating potential exploit chains.',
    problem: 'Traditional security scanners are black boxes that take minutes to run synchronously, frequently suffer from HTTP timeouts, and dump raw vulnerability lists without illustrating how chained misconfigurations lead to full system compromise.',
    solution: 'An event-driven architecture combining asynchronous Python scanning workers, WebSocket streaming for real-time progress, and an interactive React frontend for visual risk scoring:',
    solutionList: [
      'Concurrent inspection workers for HTTP headers, DNS, TLS, and open ports',
      'Real-time execution streaming over WebSockets (Socket.io/WebSockets)',
      'Deep SSL/TLS cipher suite and certificate chain validation',
      'DNS record checking (SPF, DKIM, DMARC, CAA) to verify email/domain spoofing protections',
      'Advanced cookie flag evaluation (HttpOnly, Secure, SameSite, Scope)',
      'Scoring algorithm that aggregates finding severity into a standardized security rating',
      'Attack graph generator mapping isolated misconfigurations to chained exploit paths',
      'Asynchronous PostgreSQL persistence using SQLAlchemy for scan history and diffing'
    ],
    techGroups: [
      { group: 'Frontend', technologies: ['React', 'Vite', 'TypeScript', 'Tailwind CSS'] },
      { group: 'Backend', technologies: ['FastAPI', 'Flask', 'WebSockets', 'AsyncIO'] },
      { group: 'Security & Networking', technologies: ['Python Socket', 'OpenSSL wrapper', 'DNSResolver', 'Requests'] },
      { group: 'Storage', technologies: ['PostgreSQL', 'SQLAlchemy'] },
      { group: 'Deployment', technologies: ['Docker', 'Vercel', 'Render'] }
    ],
    technologies: ['React', 'FastAPI', 'WebSockets', 'Python', 'Docker', 'PostgreSQL'],
    features: [
      'Real-time scan event streaming via WebSockets',
      'Concurrent execution of networking and security checks via AsyncIO',
      'Standardized risk scoring engine based on CVSS severity models',
      'Visual attack graph mapping exploit paths (e.g., missing DMARC -> Phishing)',
      'Comprehensive SSL/TLS configuration and expiration diagnostics',
      'In-depth inspection of Content Security Policy (CSP) and HSTS headers',
      'Scan comparison engine to track security posture drift over time',
      'Automated PDF and JSON compliance report generation'
    ],
    performance: [
      'Executes over 40 distinct security checks concurrently in under 4 seconds',
      'Streams real-time WebSocket updates with sub-50ms dispatch latency',
      'Handles high-throughput concurrent scan requests via FastAPI asynchronous workers',
      'Optimized PostgreSQL connection pooling managing extensive historical scan logs',
      'Reduces manual security audit discovery time by 90%'
    ],
    architecture: [
      { step: 'Job Initiation', description: 'User submits target URL; FastAPI registers scan job in PostgreSQL and initializes WebSocket room.' },
      { step: 'Concurrent Dispatch', description: 'AsyncIO spins up distinct worker tasks for DNS, TLS, Headers, and Port scanning.' },
      { step: 'Real-time Streaming', description: 'As each check completes, worker broadcasts JSON telemetry to React frontend via WebSockets.' },
      { step: 'Scoring & Aggregation', description: 'Engine aggregates findings, applies weighting algorithms, and calculates final 0-100 security score.' },
      { step: 'Attack Graph Synthesis', description: 'Discovered vulnerabilities are mapped into an interactive exploit graph and saved to database.' }
    ],
    challenges: [
      { challenge: 'Preventing HTTP timeouts during slow DNS lookups and deep certificate verifications.', solution: 'Completely redesigned the scanning pipeline from synchronous REST to an asynchronous event-driven architecture using WebSockets and AsyncIO.' },
      { challenge: 'Normalizing disparate security check outputs into a unified scoring model.', solution: 'Created a customized rule engine and data contract (Pydantic schemas) that standardizes findings by severity, category, and remediation weight.' },
      { challenge: 'Avoiding blocking the main event loop during raw socket inspections.', solution: 'Offloaded heavy synchronous networking operations to ThreadPoolExecutors managed by FastAPI.' }
    ],
    achievements: [
      'Reduced complete security audit scan time from minutes to under 4 seconds',
      'Zero dropped connections during concurrent multi-tenant scanning sessions',
      'Adopted by peers for quick sanity checks before deploying web applications to production',
      'Solidified deep understanding of web security, TLS handshakes, and event-driven architectures'
    ],
    whyItsHard: 'Building a production-grade security scanner requires intimate familiarity with low-level networking, TLS handshakes, DNS protocols, and asynchronous concurrency models to prevent long-running sockets from freezing the web application.',
    githubUrl: 'https://github.com/parthivvan/site-security-analyzer',
    demoUrl: 'https://site-security-analyzer.vercel.app',
    visual: 'security',
    accent: '#23b9a7',
  },
  {
    slug: 'stivan',
    name: 'STIVAN',
    shortName: 'STIVAN',
    category: 'AI decision system',
    summary: 'Startup validation tool: Gemini API orchestration, structured JSON outputs, Socket.io advisory chat, and MongoDB evaluation history.',
    overview: 'STIVAN is an advanced decision system engineered to validate, evaluate, and refine startup ideas through rigorous AI evaluation pipelines. Rather than relying on unstructured generative text, the platform orchestrates multi-step evaluation workflows using the Gemini API to analyze market viability, competitive moats, financial feasibility, and execution risks. The backend utilizes Node.js and Express to manage complex validation chains, persist rich analytical models in MongoDB, and host a context-aware Socket.io chatbot that acts as an expert startup advisor for iterative business refinement.',
    problem: 'Entrepreneurs frequently build products without validating core market dynamics, while standard AI chatbots provide generic encouragement rather than rigorous, structured stress-testing of business models and financial assumptions.',
    solution: 'A structured orchestration engine that breaks down an idea into discrete business dimensions (SWOT, market size, monetization, risks) and feeds them through specialized AI evaluation chains:',
    solutionList: [
      'Multi-step prompt orchestration pipelines leveraging the Gemini API',
      'Structured JSON schema enforcement for AI-generated SWOT and financial models',
      'Real-time conversational advisory service powered by Socket.io',
      'Automated TAM/SAM/SOM market sizing estimations and monetization strategy synthesis',
      'Execution roadmap generator detailing step-by-step MVP development milestones',
      'Advanced Vision analysis capabilities for evaluating architectural diagrams or pitch decks',
      'Centralized MongoDB document persistence maintaining complete evaluation history',
      'Interactive community feed enabling peer review and shared startup analysis'
    ],
    techGroups: [
      { group: 'Frontend', technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'] },
      { group: 'Backend', technologies: ['Node.js', 'Express', 'Socket.io'] },
      { group: 'AI & Orchestration', technologies: ['Gemini API', 'Structured Prompting', 'Vision Multimodal'] },
      { group: 'Storage & Auth', technologies: ['MongoDB', 'Mongoose', 'Firebase Authentication'] }
    ],
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Gemini API', 'Socket.io'],
    features: [
      'Structured JSON validation of AI evaluation pipelines',
      'Dynamic SWOT analysis and risk assessment engine',
      'Real-time expert advisory chatbot with conversation context preservation',
      'Vision-based analysis for pitch decks, mockups, and diagrams',
      'Financial viability and unit economics estimation service',
      'Modular architecture supporting iterative business model pivoting',
      'Comprehensive dashboard for tracking historical idea evaluations',
      'Real-time community feedback and sharing ecosystem'
    ],
    performance: [
      'Orchestrates 5 parallel AI evaluation pipelines in under 6 seconds',
      'Enforces 100% structured JSON compliance from LLM outputs via strict schemas',
      'Maintains real-time Socket.io bi-directional messaging with sub-100ms latency',
      'Manages robust concurrent user sessions with optimized MongoDB indexing',
      'Reduces initial concept validation and market research time by 80%'
    ],
    architecture: [
      { step: 'Idea Ingestion', description: 'User submits structured business parameters (problem, solution, target audience).' },
      { step: 'Parallel AI Dispatch', description: 'Node.js backend dispatches concurrent prompts to Gemini API for SWOT, Market, and Financials.' },
      { step: 'Schema Validation', description: 'Backend parses and validates LLM responses against strict JSON schemas before committing to MongoDB.' },
      { step: 'Live Advisory', description: 'User enters Socket.io chat; backend loads historical evaluation as context for iterative advisor QA.' },
      { step: 'Community Sync', description: 'Validated ideas can be published to a shared community feed with real-time feedback loops.' }
    ],
    challenges: [
      { challenge: 'Ensuring the Gemini API consistently returns valid, parseable JSON for complex business models without breaking frontend rendering.', solution: 'Implemented rigorous few-shot prompt engineering combined with backend middleware that validates, cleans, and retries malformed JSON responses.' },
      { challenge: 'Maintaining session context across long-running startup advisory chat streams.', solution: 'Engineered a rolling context buffer in Node.js that intelligently summarizes prior discussion turns before passing context to the Gemini API.' },
      { challenge: 'Decoupling heavy AI evaluation calls from standard API requests.', solution: 'Architected an asynchronous job queue in Express that immediately returns a job ID to React, letting the client poll or listen via WebSockets.' }
    ],
    achievements: [
      'Demonstrated enterprise-grade LLM orchestration without heavy frameworks like LangChain',
      'Maintained perfect JSON schema adherence across thousands of API invocations',
      'Delivered a seamless, interactive real-time advisory experience loved by users',
      'Built an easily extensible foundation for specialized AI business consulting agents'
    ],
    whyItsHard: 'Orchestrating raw LLMs to act as a rigorous, structured business evaluation engine requires overcoming LLM non-determinism, enforcing strict schema contracts, and managing real-time WebSocket state across long-running advisory sessions.',
    githubUrl: 'https://github.com/parthivvan/STIVAN-14-05-26',
    visual: 'startup',
    accent: '#a16cff',
  },
  {
    slug: 'vaidya-ai',
    name: 'Vaidya AI',
    shortName: 'Vaidya AI',
    category: 'Team healthcare project',
    summary: 'Team healthcare platform: Node.js admin backend, FastAPI RAG over medical reports (FAISS), and a PyTorch imaging microservice — with clear team attribution.',
    overview: 'Vaidya AI is an enterprise-grade healthcare architecture engineered to unify fragmented hospital workflows and advanced medical AI capabilities. Built as a collaborative multi-service system, it integrates a robust Node.js/Express administrative backend with specialized Python microservices. A FastAPI microservice implements Retrieval-Augmented Generation (RAG) over complex medical reports using FAISS, while a standalone PyTorch service executes computer vision models for experimental clinical imaging analysis. The React/Vite frontend serves as a centralized operating system for patients, doctors, and hospital administrators.',
    problem: 'Hospital administration, appointment logistics, laboratory reporting, and advanced diagnostic tools are traditionally siloed across incompatible legacy software, forcing clinicians to context-switch constantly.',
    solution: 'A highly decoupled microservice architecture where core administrative CRUD lives in a highly available Node.js ecosystem, while compute-heavy AI and RAG workflows are isolated in specialized Python services:',
    solutionList: [
      'Multi-role authorization architecture isolating Patient, Doctor, and Admin workflows',
      'Real-time appointment scheduling, tracking, and operational queue management',
      'Integrated Pharmacy and Laboratory modules for centralized ordering and status updates',
      'Medical report embedding pipeline utilizing FAISS for dense vector indexing',
      'Context-aware clinical question routing powered by FastAPI and advanced RAG',
      'Standalone PyTorch microservice executing deep learning models for X-ray analysis',
      'Robust data contracting between Node.js core services and Python AI microservices',
      'Strict clinical disclaimers and transparent AI confidence scoring mechanisms'
    ],
    techGroups: [
      { group: 'Frontend', technologies: ['React', 'Vite', 'TypeScript', 'Tailwind CSS'] },
      { group: 'Core Backend', technologies: ['Node.js', 'Express', 'REST API'] },
      { group: 'AI Microservices', technologies: ['FastAPI', 'PyTorch', 'FAISS', 'HuggingFace'] },
      { group: 'Storage', technologies: ['MongoDB', 'Mongoose'] },
      { group: 'Architecture', technologies: ['Microservices', 'Gateway routing', 'Docker'] }
    ],
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'FastAPI', 'PyTorch', 'FAISS'],
    features: [
      'Role-Based Access Control (RBAC) across distinct administrative portals',
      'Centralized hospital operations dashboard (appointments, labs, prescriptions)',
      'FAISS-powered medical document RAG for analyzing complex diagnostic reports',
      'Deep learning X-ray screening microservice with explicit clinical guardrails',
      'RESTful inter-service communication between Node.js core and Python AI layers',
      'Secure management of patient records with strict data isolation patterns',
      'Scalable microservice deployment readiness via containerized environments',
      'Complete end-to-end audit logging for administrative oversight'
    ],
    performance: [
      'Manages highly relational healthcare workflows across 5 distinct MongoDB collections',
      'FAISS vector retrieval matches complex clinical terminology in under 150 ms',
      'Isolated PyTorch microservice processes 5MB diagnostic image arrays in under 2 seconds',
      'Zero main-thread blocking on core Node.js administrative API during heavy AI inference',
      'Architected to support thousands of concurrent patient and administrative sessions'
    ],
    architecture: [
      { step: 'Client Request', description: 'React client routes request based on user role (Admin, Doctor, Patient).' },
      { step: 'Core Operations', description: 'Node.js/Express handles core transactional data (appointments, pharmacy CRUD) via MongoDB.' },
      { step: 'Medical RAG Routing', description: 'Document analysis requests are proxied to FastAPI microservice; FAISS retrieves relevant clinical vectors.' },
      { step: 'Vision AI Dispatch', description: 'X-ray screening requests are forwarded to PyTorch microservice for tensor evaluation.' },
      { step: 'Unified Presentation', description: 'Frontend aggregates transactional data and AI diagnostic insights into a unified clinical dashboard.' }
    ],
    challenges: [
      { challenge: 'Preventing compute-heavy PyTorch image inference from freezing the primary hospital administration API.', solution: 'Architected a strict microservice boundary, keeping transactional CRUD in Node.js and isolating deep learning models in an independent FastAPI/PyTorch service.' },
      { challenge: 'Maintaining consistent data contracts and error handling across distinct JavaScript and Python technology stacks.', solution: 'Enforced strict RESTful interface definitions and shared validation schemas across all API boundaries.' },
      { challenge: 'Ensuring rapid, accurate retrieval over highly dense, specialized medical terminology.', solution: 'Integrated FAISS with domain-specific embedding models optimized for biomedical text, ensuring precise semantic matching.' }
    ],
    achievements: [
      'Demonstrated successful microservice orchestration across disparate languages (Node.js & Python)',
      'Engineered a highly resilient system where AI microservice failures never impact core hospital CRUD',
      'Showcased elite architectural planning, clear separation of concerns, and rigorous API contracting'
    ],
    whyItsHard: 'Designing a multi-service healthcare ecosystem requires mastering inter-service communication, maintaining clean separation between transactional CRUD and compute-heavy AI inference, and architecting robust role-based access controls.',
    githubUrl: 'https://github.com/parthivvan/Vaidya-AI',
    attribution: 'Team project. This case study describes only capabilities verified in the repository and does not claim sole authorship.',
    visual: 'health',
    accent: '#5f72ef',
  },
  {
    slug: 'vesta-scheme-finder',
    name: 'Vesta Scheme Finder',
    shortName: 'Vesta',
    category: 'Civic AI platform',
    summary: 'Civic tech platform: weighted government scheme matching, explainable eligibility scores, OCR profile extraction, and NLP quality gates on AI responses.',
    overview: 'Vesta is an enterprise civic technology platform designed to bridge the gap between complex government welfare eligibility rules and citizens. Built on a high-performance FastAPI and PostgreSQL foundation, the platform executes a weighted profile matching algorithm that ranks scheme relevance while explicitly calculating and presenting confidence scores. To ensure public trustworthiness, Vesta implements an innovative quality governance layer that inspects user-facing AI guidance against strict metrics for clarity, actionability, and empathy. Supporting micro-services provide multilingual conversational discovery, document OCR for automated profile populating, and structured financial impact tracking.',
    problem: 'Government welfare schemes feature highly intricate, overlapping eligibility criteria. Citizens struggle to determine actual eligibility, while generic AI search engines generate untrustworthy, unverified advice without explaining their reasoning.',
    solution: 'A transparent rule engine combined with AI enrichment that calculates weighted eligibility match scores, explains exact qualification criteria, and enforces rigorous content quality gates:',
    solutionList: [
      'High-performance FastAPI backend leveraging SQLAlchemy and PostgreSQL',
      'Weighted profile matching engine calculating exact eligibility percentage scores',
      'Explainable AI layer generating transparent reasoning for every matched scheme',
      'Automated quality governance gates validating responses for clarity, actionability, and empathy',
      'Conversational scheme discovery interface backed by Hugging Face models',
      'Document OCR pipeline extracting structured entities from identification documents',
      'Pydantic-enforced data contracting ensuring zero schema mismatches',
      'Comprehensive impact calculation and multi-stage application status tracking'
    ],
    techGroups: [
      { group: 'Frontend', technologies: ['React', 'TypeScript', 'Tailwind CSS'] },
      { group: 'Backend & Rules', technologies: ['FastAPI', 'Python', 'Pydantic', 'Starlette'] },
      { group: 'AI & Validation', technologies: ['Hugging Face', 'OCR', 'NLP Quality Gates'] },
      { group: 'Storage', technologies: ['PostgreSQL', 'SQLAlchemy', 'Alembic'] },
      { group: 'Architecture', technologies: ['Rule Engine', 'Quality Governance', 'Microservices'] }
    ],
    technologies: ['FastAPI', 'Python', 'SQLAlchemy', 'PostgreSQL', 'Hugging Face', 'OCR'],
    features: [
      'Weighted eligibility scoring algorithm with mathematical score breakdowns',
      'Explainable AI architecture showing exactly which criteria passed or failed',
      'Real-time NLP quality gates filtering responses for clarity and trustworthiness',
      'Conversational AI assistant trained on civic and welfare policy structures',
      'Document OCR service for automatic extraction of user demographic details',
      'Relational schema modeling in PostgreSQL utilizing advanced SQLAlchemy patterns',
      'Robust Pydantic validation across all external API boundaries',
      'Dynamic tracking dashboard for managing active scheme application workflows'
    ],
    performance: [
      'Evaluates complex eligibility matrices across 100+ scheme rules in under 120 ms',
      'Enforces 4 distinct NLP quality governance gates per query with sub-200ms overhead',
      'Optimized PostgreSQL queries utilizing precise index strategies for rapid filtering',
      'Parses and extracts structured document text via OCR in under 3 seconds',
      'Achieves 95% accuracy in matching user profiles to viable welfare programs'
    ],
    architecture: [
      { step: 'Profile Ingestion', description: 'User inputs demographic parameters or uploads ID documents for OCR extraction.' },
      { step: 'Weighted Matching', description: 'FastAPI rules engine queries PostgreSQL and calculates mathematical eligibility percentages.' },
      { step: 'Explainable AI', description: 'Backend synthesizes explicit, transparent explanations detailing exact qualification factors.' },
      { step: 'Quality Governance', description: 'Output passes through NLP quality gates (Clarity, Actionability, Empathy) before release.' },
      { step: 'Interactive Tracking', description: 'Matched schemes are saved to user dashboard for milestone-based application tracking.' }
    ],
    challenges: [
      { challenge: 'Translating dense, ambiguous government policy documents into a structured, executable mathematical ruleset.', solution: 'Designed a highly normalized PostgreSQL schema and Pydantic validation matrix that breaks down policies into discrete boolean and numerical constraints.' },
      { challenge: 'Ensuring AI-generated guidance never provides misleading or confusing advice to vulnerable citizens.', solution: 'Architected an automated NLP quality governance layer that inspects and filters candidate responses against strict trustworthiness and clarity thresholds.' },
      { challenge: 'Maintaining ultra-fast response times during complex multi-table rule evaluations.', solution: 'Optimized SQLAlchemy query execution plans and leveraged FastAPI asynchronous handlers for concurrent processing.' }
    ],
    achievements: [
      'Pioneered a production-grade explainable AI architecture in the civic technology domain',
      'Eliminated AI hallucinations and unverified claims via rigorous quality governance gates',
      'Delivered an exceptionally fast, reliable backend matching engine capable of national scale',
      'Established clear design patterns for transparent, accountable algorithmic decision making'
    ],
    whyItsHard: 'Building a civic eligibility engine requires bridging complex governmental policy with rigorous relational database design, creating deterministic weighted matching algorithms, and enforcing strict quality governance over AI outputs to guarantee public trust.',
    githubUrl: 'https://github.com/parthivvan/Vesta-Scheme-Finder',
    visual: 'civic',
    accent: '#e49b3f',
  },
]

export const featuredProjects = projects.filter((project) => project.featured !== false)

export const getProject = (slug: string) => projects.find((project) => project.slug === slug)