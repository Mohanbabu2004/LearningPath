/* =====================================================================
   LearningPath - Branch-Wise & Year-Wise (2010-2030) Engineering Projects
   Branches: AI, AI & ML, CSE, DS, ECE, EEE
   Covers every year 2010..2030 + Expected IT Company Fresher Hiring Info
   ===================================================================== */
(function (window) {
  window.PROJECT_BRANCHES = [
    { id: 'all', label: 'All Branches', icon: '🌐', badge: 'ALL' },
    { id: 'AI', label: 'AI', icon: '🤖', badge: 'AI' },
    { id: 'AI & ML', label: 'AI & ML', icon: '🧠', badge: 'AI & ML' },
    { id: 'CSE', label: 'CSE', icon: '💻', badge: 'CSE' },
    { id: 'DS', label: 'DS (Data Science)', icon: '📊', badge: 'DS' },
    { id: 'ECE', label: 'ECE', icon: '📡', badge: 'ECE' },
    { id: 'EEE', label: 'EEE', icon: '⚡', badge: 'EEE' }
  ];

  window.PROJECT_ERAS = [
    { id: 'all', label: 'All Years (2010–2030)' },
    { id: '2010-2015', label: '2010–2015 (Foundation)' },
    { id: '2016-2020', label: '2016–2020 (Cloud & DL)' },
    { id: '2021-2025', label: '2021–2025 (GenAI & Edge)' },
    { id: '2026-2030', label: '2026–2030 (Autonomous Future)' }
  ];

  window.FRESHER_HIRING_TRACKS = [
    {
      track: 'IT Service & Digital Engineering',
      branches: 'CSE • AI & ML • DS • ECE • EEE',
      companies: ['TCS Digital / Prime', 'Infosys SP', 'Accenture', 'Cognizant GenC Next', 'Wipro Turbo', 'Capgemini', 'HCLTech'],
      roles: 'Associate Software Engineer, System Engineer, Cloud/AI Analyst',
      expectedCTC: '₹4.5 – ₹9.0 LPA (Fresher Tier)',
      mustHave: '2 full-stack or AI/automation projects deployed live + SQL + Git + DSA basics'
    },
    {
      track: 'Product SaaS & Big Tech',
      branches: 'CSE • AI • AI & ML • DS',
      companies: ['Zoho', 'Freshworks', 'Amazon', 'Microsoft', 'Flipkart', 'PayPal', 'Oracle'],
      roles: 'SDE-1 (Fresher), Junior Backend / Full-Stack Developer, Applied AI Trainee',
      expectedCTC: '₹8.0 – ₹24.0+ LPA (Product Tier)',
      mustHave: 'Clean REST/Microservice system, Caching/DB indexing, Unit tests & Problem solving'
    },
    {
      track: 'AI, ML & Data Science Specialist',
      branches: 'AI • AI & ML • DS • CSE',
      companies: ['Fractal Analytics', 'Tiger Analytics', 'Mu Sigma', 'NVIDIA', 'IBM AI', 'Databricks Partners'],
      roles: 'Junior Data Scientist, Trainee ML Engineer, RAG / GenAI Engineer',
      expectedCTC: '₹6.0 – ₹16.0 LPA (Data & AI Tier)',
      mustHave: 'End-to-end ML pipeline or RAG workflow with evaluation metrics & interactive demo'
    },
    {
      track: 'Core ECE / EEE & Embedded IT',
      branches: 'ECE • EEE • CSE',
      companies: ['Qualcomm', 'Texas Instruments', 'Bosch Global', 'Tata Elxsi', 'KPIT Technologies', 'Siemens', 'Schneider Electric'],
      roles: 'Embedded Firmware Fresher, EV/BMS Software Trainee, IoT & VLSI Engineer',
      expectedCTC: '₹5.5 – ₹14.0 LPA (Core & R&D Tier)',
      mustHave: 'C/Embedded C, RTOS/MQTT IoT telemetry or Verilog/MATLAB/Smart-Grid simulation'
    }
  ];

  // 42 curated projects (7 per branch across AI, AI & ML, CSE, DS, ECE, EEE),
  // spanning every single year from 2010 to 2030 (2 projects per year across 21 years).
  window.BRANCH_PROJECTS_CATALOG = [
    // ================= AI (7 projects) =================
    {
      id: 'ai-2010',
      branch: 'AI',
      year: 2010,
      title: 'Rule-Based Medical Triage Expert System',
      summary: 'Knowledge-base inference engine using forward chaining rules to assist clinics with preliminary symptom screening.',
      tech: ['Python', 'Prolog / Rules', 'SQLite', 'CLI'],
      fresherRole: 'Junior Software / AI Developer',
      companies: ['TCS', 'Infosys', 'Wipro', 'Cognizant'],
      demand: 'Foundation Classic'
    },
    {
      id: 'ai-2013',
      branch: 'AI',
      year: 2013,
      title: 'A* Pathfinding Smart Warehouse Robot Planner',
      summary: 'Heuristic grid search simulator computing collision-free optimal paths for automated warehouse picking carts.',
      tech: ['C++', 'Python', 'A* Search', 'HTML5 Canvas'],
      fresherRole: 'Software Engineer (Algorithms)',
      companies: ['Amazon Robotics', 'Bosch', 'Zoho', 'HCLTech'],
      demand: 'Core Logic'
    },
    {
      id: 'ai-2017',
      branch: 'AI',
      year: 2017,
      title: 'Multi-Intent Campus Helpdesk NLP Chatbot',
      summary: 'Contextual intent classifier and entity extractor answering student admissions, timetable, and exam queries 24/7.',
      tech: ['Python', 'NLTK / spaCy', 'Flask', 'REST API'],
      fresherRole: 'Junior NLP / Bot Engineer',
      companies: ['Accenture', 'Freshworks', 'IBM', 'Capgemini'],
      demand: 'High Hiring'
    },
    {
      id: 'ai-2021',
      branch: 'AI',
      year: 2021,
      title: 'Vision Transformer Traffic Violation Detector',
      summary: 'Real-time computer vision pipeline detecting helmet violations and license plates from traffic CCTV feeds.',
      tech: ['PyTorch', 'OpenCV', 'YOLOv5', 'FastAPI'],
      fresherRole: 'Computer Vision Trainee',
      companies: ['NVIDIA', 'Qualcomm', 'L&T Tech', 'Infosys'],
      demand: 'Very High'
    },
    {
      id: 'ai-2024',
      branch: 'AI',
      year: 2024,
      title: 'Enterprise RAG Document Assistant with Citations',
      summary: 'Retrieval-Augmented Generation QA app indexing company PDFs into vector embeddings with grounded page citations.',
      tech: ['LangChain', 'OpenAI / Claude API', 'FAISS', 'Next.js'],
      fresherRole: 'Junior GenAI Engineer',
      companies: ['TCS Prime', 'Deloitte', 'Amazon', 'Microsoft'],
      demand: 'Top 2024 Hiring'
    },
    {
      id: 'ai-2026',
      branch: 'AI',
      year: 2026,
      title: 'Autonomous Multi-Agent Code Review & QA Copilot',
      summary: 'Specialized AI agents that inspect pull requests, generate unit tests, check OWASP security, and verify builds.',
      tech: ['CrewAI', 'TypeScript', 'Node.js', 'LLM Tool Calling'],
      fresherRole: 'AI Agent Engineer (Fresher)',
      companies: ['Microsoft', 'Google', 'Atlassian', 'Zoho'],
      demand: 'Peak Fresher Hiring'
    },
    {
      id: 'ai-2029',
      branch: 'AI',
      year: 2029,
      title: 'Multimodal Voice-First Accessibility OS Co-Pilot',
      summary: 'Low-latency real-time speech, screen-understanding, and workflow automation assistant for enterprise operations.',
      tech: ['WebRTC', 'Multimodal LLM', 'Edge Inference', 'React'],
      fresherRole: 'Applied AI Engineer',
      companies: ['Google', 'OpenAI Ecosystem', 'Accenture AI', 'Freshworks'],
      demand: 'Future Flagship'
    },

    // ================= AI & ML (7 projects) =================
    {
      id: 'aiml-2011',
      branch: 'AI & ML',
      year: 2011,
      title: 'Bayesian Spam & Phishing Email Filter',
      summary: 'Naive Bayes statistical text classifier scoring suspicious email headers and body tokens to block phishing.',
      tech: ['Python', 'Scikit-learn', 'TF-IDF', 'MySQL'],
      fresherRole: 'Junior Analyst / Python Dev',
      companies: ['Infosys', 'TCS', 'Wipro', 'Cisco'],
      demand: 'ML Essential'
    },
    {
      id: 'aiml-2014',
      branch: 'AI & ML',
      year: 2014,
      title: 'Collaborative Filtering E-Commerce Recommender',
      summary: 'Matrix factorization engine recommending top-5 products to shoppers based on browsing and purchase similarity.',
      tech: ['Python', 'NumPy', 'SVD Matrix', 'Flask'],
      fresherRole: 'Trainee ML Developer',
      companies: ['Flipkart', 'Amazon', 'Myntra', 'Accenture'],
      demand: 'Classic SaaS'
    },
    {
      id: 'aiml-2018',
      branch: 'AI & ML',
      year: 2018,
      title: 'CNN Chest X-Ray & Diabetic Retinopathy Screener',
      summary: 'Transfer-learned ResNet image classification pipeline generating Grad-CAM heatmaps for rapid clinical triage.',
      tech: ['TensorFlow', 'Keras', 'ResNet50', 'Streamlit'],
      fresherRole: 'Junior Deep Learning Engineer',
      companies: ['Philips Healthcare', 'GE HealthCare', 'TCS', 'IBM'],
      demand: 'High Impact'
    },
    {
      id: 'aiml-2022',
      branch: 'AI & ML',
      year: 2022,
      title: 'Real-Time Credit Card Fraud XGBoost Pipeline',
      summary: 'Imbalanced SMOTE + XGBoost anomaly scoring service flagging fraudulent transactions in under 30ms.',
      tech: ['XGBoost', 'FastAPI', 'Docker', 'PostgreSQL'],
      fresherRole: 'Machine Learning Engineer (Fresher)',
      companies: ['PayPal', 'Visa', 'JPMorgan Chase', 'Razorpay'],
      demand: 'Top FinTech Hiring'
    },
    {
      id: 'aiml-2025',
      branch: 'AI & ML',
      year: 2025,
      title: 'LoRA Fine-Tuned Domain Customer Support SLM',
      summary: 'Parameter-efficient fine-tuning of an open-weights 7B language model for accurate IT ticket resolution.',
      tech: ['PyTorch', 'HuggingFace PEFT', 'QLoRA', 'vLLM'],
      fresherRole: 'Junior ML & LLM Engineer',
      companies: ['ServiceNow', 'Freshworks', 'Zoho', 'Cognizant'],
      demand: 'Hot 2025–2026'
    },
    {
      id: 'aiml-2027',
      branch: 'AI & ML',
      year: 2027,
      title: 'Federated Privacy-Preserving Hospital ML Trainer',
      summary: 'Train shared disease prediction models across clinic nodes without moving raw patient records off-premise.',
      tech: ['Flower FL', 'PyTorch', 'Differential Privacy', 'gRPC'],
      fresherRole: 'Applied ML Engineer',
      companies: ['Google Health', 'NVIDIA', 'Deloitte', 'Optum'],
      demand: 'Emerging High'
    },
    {
      id: 'aiml-2030',
      branch: 'AI & ML',
      year: 2030,
      title: 'Self-Evaluating MLOps Drift & Auto-Retrain Platform',
      summary: 'Closed-loop ML observability hub detecting data drift, shadow-testing candidate weights, and promoting safely.',
      tech: ['MLflow', 'Kubernetes', 'Evidently AI', 'Python'],
      fresherRole: 'MLOps Engineer (Fresher)',
      companies: ['Databricks', 'Snowflake', 'Amazon AWS', 'Microsoft'],
      demand: 'Future 2030 Standard'
    },

    // ================= CSE (7 projects) =================
    {
      id: 'cse-2010',
      branch: 'CSE',
      year: 2010,
      title: 'Multi-Threaded Hospital & Student Portal (LAMP/Java)',
      summary: 'Normalized relational database portal managing role-based attendance, grading, and fee receipts.',
      tech: ['Java / PHP', 'MySQL', 'HTML/CSS', 'JDBC'],
      fresherRole: 'Associate Software Engineer',
      companies: ['TCS', 'Infosys', 'Wipro', 'Tech Mahindra'],
      demand: 'Evergreen Core'
    },
    {
      id: 'cse-2015',
      branch: 'CSE',
      year: 2015,
      title: 'RESTful Ride-Booking & Geo-Matching Microservice',
      summary: 'Scalable booking backend using JWT authentication, spatial indexing, and live trip state transitions.',
      tech: ['Node.js', 'Express', 'MySQL / MongoDB', 'REST API'],
      fresherRole: 'Junior Backend Developer',
      companies: ['Uber', 'Ola', 'Swiggy', 'Zoho'],
      demand: 'High IT Hiring'
    },
    {
      id: 'cse-2019',
      branch: 'CSE',
      year: 2019,
      title: 'Dockerized CI/CD URL Shortener with Redis Rate-Limit',
      summary: 'High-throughput link shortener handling token-bucket rate limiting and automated GitHub Actions deployment.',
      tech: ['React', 'Go / Node.js', 'Redis', 'Docker'],
      fresherRole: 'Full-Stack / Cloud Trainee',
      companies: ['Amazon', 'Atlassian', 'Capgemini', 'Accenture'],
      demand: 'Very High'
    },
    {
      id: 'cse-2023',
      branch: 'CSE',
      year: 2023,
      title: 'Zero-Trust RBAC & JWT Multi-Tenant SaaS Starter',
      summary: 'Production authentication gateway featuring salted bcrypt hashing, RBAC route guards, audit logs, and CORS.',
      tech: ['TypeScript', 'Next.js / Express', 'JWT', 'PostgreSQL'],
      fresherRole: 'Software Development Engineer (SDE-1)',
      companies: ['Microsoft', 'Oracle', 'Paytm', 'Salesforce'],
      demand: 'Must-Have SaaS'
    },
    {
      id: 'cse-2025',
      branch: 'CSE',
      year: 2025,
      title: 'Real-Time CRDT Collaborative Code & Docs Canvas',
      summary: 'Multiplayer editor using conflict-free replicated data types and WebSockets with offline optimistic sync.',
      tech: ['TypeScript', 'Yjs CRDT', 'WebSockets', 'React'],
      fresherRole: 'Frontend / Systems Engineer',
      companies: ['Figma', 'Atlassian', 'Zoho', 'BrowserStack'],
      demand: 'Peak Product Hiring'
    },
    {
      id: 'cse-2028',
      branch: 'CSE',
      year: 2028,
      title: 'Edge-Deployed WebAssembly Serverless API Gateway',
      summary: 'Sub-10ms API router running custom Wasm security filters globally across distributed edge nodes.',
      tech: ['Rust / WebAssembly', 'Cloudflare Workers', 'TypeScript', 'HTTP/3'],
      fresherRole: 'Cloud & Distributed Systems Fresher',
      companies: ['Cloudflare', 'Vercel', 'Amazon AWS', 'Google Cloud'],
      demand: 'Next-Gen Cloud'
    },
    {
      id: 'cse-2030',
      branch: 'CSE',
      year: 2030,
      title: 'Post-Quantum Encrypted Microservices Mesh',
      summary: 'Future-ready internal service mesh incorporating lattice-based key exchange and automated telemetry tracing.',
      tech: ['Go', 'gRPC', 'OpenTelemetry', 'Kubernetes'],
      fresherRole: 'Cybersecurity / Platform Engineer',
      companies: ['Palo Alto Networks', 'CrowdStrike', 'Cisco', 'Microsoft'],
      demand: 'Future 2030 Security'
    },

    // ================= DS (Data Science - 7 projects) =================
    {
      id: 'ds-2012',
      branch: 'DS',
      year: 2012,
      title: 'Retail Sales Exploratory Data Analysis & RFM Dashboard',
      summary: 'Segment retail customers using Recency-Frequency-Monetary metrics to uncover top revenue cohorts.',
      tech: ['R / Python', 'Pandas', 'SQL', 'Tableau'],
      fresherRole: 'Junior Data Analyst',
      companies: ['Mu Sigma', 'TCS', 'Infosys', 'Nielsen'],
      demand: 'Analyst Entry'
    },
    {
      id: 'ds-2016',
      branch: 'DS',
      year: 2016,
      title: 'Customer Churn Prediction & Retention Cohort App',
      summary: 'Predict telecom & SaaS subscription cancellations 30 days ahead and rank top churn drivers.',
      tech: ['Python', 'Scikit-learn', 'Power BI', 'PostgreSQL'],
      fresherRole: 'Associate Data Scientist',
      companies: ['Tiger Analytics', 'Fractal', 'Accenture', 'Airtel'],
      demand: 'High Hiring'
    },
    {
      id: 'ds-2019',
      branch: 'DS',
      year: 2019,
      title: 'Supply Chain Time-Series Demand Forecaster',
      summary: 'Prophet & ARIMA forecasting pipeline predicting seasonal SKU inventory demand across regional hubs.',
      tech: ['Python', 'Prophet / ARIMA', 'SQL', 'Plotly'],
      fresherRole: 'Data Science Trainee',
      companies: ['Walmart Global Tech', 'Flipkart', 'Deloitte', 'EY'],
      demand: 'High Enterprise'
    },
    {
      id: 'ds-2022',
      branch: 'DS',
      year: 2022,
      title: 'Real-Time Kafka Clickstream Anomaly Pipeline',
      summary: 'Stream millions of e-commerce click events through Kafka into Spark structured streaming dashboards.',
      tech: ['Apache Kafka', 'PySpark', 'Python', 'ClickHouse'],
      fresherRole: 'Junior Data Engineer',
      companies: ['Amazon', 'Swiggy', 'Databricks Partners', 'Cognizant'],
      demand: 'Very High DE Hiring'
    },
    {
      id: 'ds-2024',
      branch: 'DS',
      year: 2024,
      title: 'Natural-Language-to-SQL Executive BI Copilot',
      summary: 'Allow non-technical managers to ask plain-English revenue questions that safely compile to read-only SQL.',
      tech: ['Python', 'DuckDB', 'FastAPI', 'SQLite / MySQL'],
      fresherRole: 'Analytics & BI Engineer (Fresher)',
      companies: ['Snowflake Partners', 'Zoho Analytics', 'Freshworks', 'IBM'],
      demand: 'Trending 2024–2026'
    },
    {
      id: 'ds-2027',
      branch: 'DS',
      year: 2027,
      title: 'Apache Iceberg Lakehouse & Automated Feature Store',
      summary: 'Unified open table format storing batch and streaming ML features with time-travel query reproducibility.',
      tech: ['Apache Iceberg', 'PySpark', 'dbt', 'Python'],
      fresherRole: 'Lakehouse Data Engineer',
      companies: ['Databricks', 'Snowflake', 'Uber', 'JPMorgan'],
      demand: 'High Growth'
    },
    {
      id: 'ds-2029',
      branch: 'DS',
      year: 2029,
      title: 'Synthetic Privacy-Safe Tabular Dataset Generator',
      summary: 'Generate statistically faithful synthetic finance & healthcare tables preserving correlations with zero PII leak.',
      tech: ['Python', 'SDV / CTGAN', 'Pandas', 'FastAPI'],
      fresherRole: 'Data Scientist (Fresher)',
      companies: ['Mastercard', 'Fractal', 'Accenture', 'HSBC Tech'],
      demand: 'Future Data Governance'
    },

    // ================= ECE (7 projects) =================
    {
      id: 'ece-2011',
      branch: 'ECE',
      year: 2011,
      title: 'RFID Smart Attendance & Access Control Controller',
      summary: 'Microcontroller-based RFID badge reader logging real-time lab entry timestamps to a serial PC database.',
      tech: ['Embedded C', '8051 / AVR', 'RFID UART', 'MySQL'],
      fresherRole: 'Embedded Systems Trainee',
      companies: ['TCS', 'Bosch', 'Larsen & Toubro', 'HCLTech'],
      demand: 'Core Classic'
    },
    {
      id: 'ece-2015',
      branch: 'ECE',
      year: 2015,
      title: 'ZigBee / ESP8266 Smart Home Telemetry Network',
      summary: 'Wireless sensor node mesh reporting room temperature, humidity, and relay control over Wi-Fi MQTT.',
      tech: ['C / Arduino', 'ESP8266', 'MQTT', 'Web Dashboard'],
      fresherRole: 'IoT Firmware Engineer',
      companies: ['Honeywell', 'Bosch', 'Wipro', 'Tata Elxsi'],
      demand: 'High IoT Hiring'
    },
    {
      id: 'ece-2018',
      branch: 'ECE',
      year: 2018,
      title: 'FPGA Verilog SPI/UART Protocol Controller Design',
      summary: 'Synthesizable RTL design and testbench verification for high-speed serial peripheral communication.',
      tech: ['Verilog HDL', 'SystemVerilog', 'Xilinx Vivado', 'C'],
      fresherRole: 'RTL / VLSI Verification Trainee',
      companies: ['Qualcomm', 'Intel', 'Texas Instruments', 'AMD'],
      demand: 'Top VLSI Hiring'
    },
    {
      id: 'ece-2020',
      branch: 'ECE',
      year: 2020,
      title: 'TinyML Edge Keyword Spotting on ARM Cortex-M',
      summary: 'Quantized 8-bit neural network running offline wake-word audio detection under 100 KB RAM.',
      tech: ['Embedded C++', 'TensorFlow Lite Micro', 'ARM CMSIS-DSP', 'STM32'],
      fresherRole: 'Edge AI Firmware Developer',
      companies: ['Qualcomm', 'Samsung R&D', 'Bosch', 'STMicroelectronics'],
      demand: 'Very High'
    },
    {
      id: 'ece-2023',
      branch: 'ECE',
      year: 2023,
      title: 'CUDA GPU-Accelerated Real-Time 5G OFDM Demodulator',
      summary: 'Parallel FFT signal processing kernel accelerating wireless MIMO channel estimation on GPU.',
      tech: ['CUDA C++', 'cuFFT', 'Python', 'DSP'],
      fresherRole: 'DSP / GPU Software Engineer',
      companies: ['NVIDIA', 'Qualcomm', 'Ericsson', 'Nokia'],
      demand: 'High Telecom + GPU'
    },
    {
      id: 'ece-2026',
      branch: 'ECE',
      year: 2026,
      title: 'ADAS Lane & Obstacle Fusion (LiDAR + Camera) ECU',
      summary: 'Automotive-grade sensor fusion pipeline computing time-to-collision alerts over CAN-FD telemetry.',
      tech: ['C++17', 'ROS2', 'CUDA', 'OpenCV'],
      fresherRole: 'Automotive Embedded Software Fresher',
      companies: ['KPIT', 'Tata Elxsi', 'Bosch', 'Continental'],
      demand: 'Peak Auto-IT Hiring'
    },
    {
      id: 'ece-2028',
      branch: 'ECE',
      year: 2028,
      title: 'RISC-V Custom Vector Coprocessor Accelerator',
      summary: 'Extend an open-source RISC-V core with custom SIMD instructions for ultra-low-power AI inference.',
      tech: ['SystemVerilog', 'RISC-V Assembly', 'C', 'Verilator'],
      fresherRole: 'Chip Architecture / Verification Fresher',
      companies: ['AMD', 'NVIDIA', 'Synopsys', 'Cadence'],
      demand: 'Future Semiconductor'
    },

    // ================= EEE (7 projects) =================
    {
      id: 'eee-2012',
      branch: 'EEE',
      year: 2012,
      title: 'Automated Power Factor Correction Unit',
      summary: 'Zero-crossing voltage/current phase detector switching capacitor banks automatically to cut reactive losses.',
      tech: ['Embedded C', 'PIC / ATmega', 'MATLAB Simulink', 'Sensors'],
      fresherRole: 'Electrical Systems Trainee',
      companies: ['L&T', 'ABB', 'Siemens', 'Crompton'],
      demand: 'Power Classic'
    },
    {
      id: 'eee-2016',
      branch: 'EEE',
      year: 2016,
      title: 'Solar PV MPPT Charge Controller & Data Logger',
      summary: 'Perturb-and-Observe maximum power point tracking DC-DC converter streaming solar yield analytics.',
      tech: ['C', 'STM32 / Arduino', 'Power Electronics', 'IoT Cloud'],
      fresherRole: 'Renewable / Firmware Engineer',
      companies: ['Schneider Electric', 'ABB', 'Tata Power', 'Bosch'],
      demand: 'Clean Energy'
    },
    {
      id: 'eee-2020',
      branch: 'EEE',
      year: 2020,
      title: 'IoT Smart Energy Meter with Theft & Overload Alert',
      summary: 'Real-time kWh telemetry node reporting load spikes and tamper alerts to utility cloud dashboards.',
      tech: ['C++', 'ESP32', 'MQTT', 'Node.js / Chart.js'],
      fresherRole: 'IoT & Smart Grid Developer',
      companies: ['Siemens', 'Honeywell', 'TCS IoT', 'Infosys'],
      demand: 'High Smart-Grid'
    },
    {
      id: 'eee-2021',
      branch: 'EEE',
      year: 2021,
      title: 'Three-Phase Induction Motor Fault Vibration AI Monitor',
      summary: 'FFT frequency spectrum classifier detecting bearing wear and phase imbalance before motor failure.',
      tech: ['Python', 'Embedded C', 'FFT Signal Processing', 'Scikit-learn'],
      fresherRole: 'Industrial Predictive Analytics Engineer',
      companies: ['GE Vernova', 'ABB', 'Rockwell Automation', 'Wipro'],
      demand: 'High Industry 4.0'
    },
    {
      id: 'eee-2024',
      branch: 'EEE',
      year: 2024,
      title: 'EV Battery Management System (BMS) SoC Estimator',
      summary: 'Extended Kalman Filter state-of-charge and cell thermal balancing simulator for EV lithium-ion packs.',
      tech: ['MATLAB / Simulink', 'Embedded C', 'CAN Bus', 'Python'],
      fresherRole: 'EV BMS Software Trainee',
      companies: ['KPIT', 'Tata Technologies', 'Ola Electric', 'Ather'],
      demand: 'Top EV Hiring'
    },
    {
      id: 'eee-2027',
      branch: 'EEE',
      year: 2027,
      title: 'V2G Smart Microgrid Load Balancing Optimizer',
      summary: 'Coordinate rooftop solar, battery storage, and bidirectional EV chargers dynamically to prevent grid peaks.',
      tech: ['Python', 'OCPP Protocol', 'FastAPI', 'Optimization'],
      fresherRole: 'Energy Software Engineer (Fresher)',
      companies: ['Siemens', 'Schneider Electric', 'Shell Tech', 'Accenture'],
      demand: 'High 2027+ Hiring'
    },
    {
      id: 'eee-2030',
      branch: 'EEE',
      year: 2030,
      title: 'AI Digital Twin for Autonomous Substation Control',
      summary: 'Real-time digital twin forecasting transformer thermal stress and automating fault isolation switching.',
      tech: ['Python', 'Digital Twin', 'Time-Series AI', 'OPC-UA'],
      fresherRole: 'Smart Grid AI & SCADA Engineer',
      companies: ['ABB', 'GE Vernova', 'Siemens', 'Hitachi Energy'],
      demand: 'Future 2030 Grid'
    }
  ];
})(window);
