// Portfolio content. Project facts: supplied masterlist; music: Illumidove public channel.
// Keep project order separate from the editorial featured selection.

const PROFILE = {
  "name": "Aparnaa Senthilnathan",
  "email": "apar2003@gmail.com",
  "github": "https://github.com/AparCode",
  "linkedin": "https://www.linkedin.com/in/aparnaain/",
  "youtube": "https://www.youtube.com/@illumidove",
  "linktree": "https://linktr.ee/illumidove",
  // Corrected Applied AI master (Dec 12, 2026), published with the owner's approval.
  // Replace this file to update the resume; keep the path so existing links work.
  "resume": "./resume-applied-ai.pdf"
};

const CATEGORIES = [
  {
    "id": "all",
    "label": "All projects"
  },
  {
    "id": "ai",
    "label": "AI & ML"
  },
  {
    "id": "music",
    "label": "Music tech"
  },
  {
    "id": "gfx",
    "label": "Graphics & XR"
  },
  {
    "id": "apps",
    "label": "Apps & data"
  }
];

const PROJECTS = [
  {
    "id": "artsonna",
    "title": "Artsonna",
    "cats": [
      "apps"
    ],
    "context": "Team of 4 · August–October 2026 — Completed",
    "summary": "From my Base44 portfolio prototype to a four-person creative marketplace project selected for the NYU Leslie Startup Bootcamp.",
    "description": "Artsonna grew out of two stages of creative-product exploration. I independently directed an AI-assisted Base44 prototype, first called PersonaFolio / Atelier, around identity, aesthetics, and portfolio inputs. I later joined a four-person team developing Artsonna, a creative marketplace prototype selected for the NYU Leslie Startup Bootcamp.",
    "skills": [
      "Base44",
      "Product Requirements",
      "AI-assisted Prototyping",
      "Design Iteration"
    ],
    "thumb": "images/logo/artsonna-logo.png",
    "media": [],
    "demo": "https://artsonna.base44.app/",
    "repo": "https://github.com/Likhithaa-Guntaka/artsonna",
    "metrics": [],
    "date": "August–October 2026 — Completed",
    "contributions": [
      "Defined the original prototype’s requirements and identity/aesthetic onboarding, including portfolio and social inputs.",
      "Iterated the design through Base44 prompts and requested back navigation and YouTube integration."
    ],
    "outcomes": [
      "Selected for the NYU Leslie Startup Bootcamp."
    ],
    "thumbAlt": "Artsonna project logo",
    "verificationNote": "The later React/Vite/Tailwind marketplace was a team implementation. My independently attributable work is the earlier prototype direction; neither stage is presented as a production deployment."
  },
  {
    "id": "gravityplaybook",
    "title": "The Gravity Playbook",
    "cats": [
      "apps"
    ],
    "context": "Team of 4 · WNBA Mini Data Jam · October 2026",
    "date": "October 2026",
    "summary": "A four-person WNBA analytics project exploring player positioning and defensive attention. I contributed presentation design, technical storytelling, and analysis discussions.",
    "description": "For the WNBA Mini Data Jam, our four-person team explored player positioning and defensive attention through six court zones and five-player assignments. I focused on presentation design, technical storytelling, and collaborative analysis discussions. The team used AWS Kiro during development.",
    "skills": [
      "AWS Kiro"
    ],
    "skillsLabel": "Team tools",
    "contributions": [
      "Designed the project presentation.",
      "Helped communicate the analysis through technical storytelling.",
      "Participated in collaborative data-analysis discussions."
    ],
    "personalSkills": [
      "Presentation Design",
      "Technical Storytelling",
      "Collaborative Data Analysis"
    ],
    "thumb": "images/logo/gravity-playbook-logo.png",
    "thumbAlt": "The Gravity Playbook logo: an orange basketball framed by smaller basketballs",
    "preserveThumb": true,
    "media": [],
    "repo": "",
    "demo": "",
    "metrics": [],
    "verificationNote": "The analysis was exploratory; I did not implement the model or establish causal effects on game outcomes."
  },
  {
    "id": "musictheoryagent",
    "date": "June 2026",
    "title": "Music Theory Agent",
    "cats": [
      "ai",
      "music"
    ],
    "context": "Individual · One-hour AssemblyAI hackathon",
    "summary": "A voice-agent prototype for music-theory guidance, built in a one-hour hackathon: streaming audio, short-lived tokens, and desktop and browser interfaces.",
    "description": "I built Music Theory Agent in June 2026 for a one-hour AssemblyAI hackathon that required building with Claude, so Claude helped write the code. The prototype streams audio through an AssemblyAI Voice Agent WebSocket session from a Python/Tkinter desktop interface. I then moved it to a browser microphone interface and visualizer that uses a FastAPI endpoint for short-lived session tokens.",
    "skills": [
      "Python",
      "AssemblyAI Voice Agent API",
      "WebSockets",
      "FastAPI",
      "Tkinter",
      "JavaScript"
    ],
    "thumb": "images/logo/music-theory-agent-logo.png",
    "media": [],
    "repo": "https://github.com/AparCode/music-theory-assistant",
    "demo": "",
    "metrics": [],
    "verificationNote": "This is a hackathon prototype. Offline backend tests run in CI, but a full end-to-end voice conversation on the current version is unverified, the browser button issue is unresolved, and typed chat is a placeholder.",
    "thumbAlt": "Music Theory Agent project logo",
    "contributions": [
      "Built streaming audio handling with 24 kHz mono PCM16 input, with Claude assistance as the hackathon required.",
      "Built desktop and browser interface prototypes and a FastAPI endpoint for short-lived session tokens."
    ]
  },
  {
    "id": "maara",
    "title": "MAARA",
    "cats": [
      "ai"
    ],
    "context": "Team of 3 · April 2026 – May 2026",
    "summary": "I extended our team’s repair assistant with BM25, hybrid retrieval, and a 20-query evaluation in which dense search ranked best.",
    "description": "MAARA (Multi-Agent Automated Repair & Refinement Assistant) began as a three-person project with Tabrez Mohamed and Ashish Ubale exploring agent-based software repair. The team built the planning, retrieval, coding, testing, and debugging workflow; my original contributions were dependency and README/logo updates. After graduation, I built a separate retrieval evaluation extension to compare dense, lexical, and hybrid search. The public archive keeps the original team credit and MIT license.",
    "skills": [
      "Python",
      "BM25",
      "Reciprocal Rank Fusion",
      "Retrieval Evaluation",
      "ChromaDB",
      "Ollama"
    ],
    "thumb": "images/logo/maara-logo.png",
    "media": [
      {
        "type": "youtube",
        "id": "0hhFTL5B0VA",
        "label": "MAARA demo"
      }
    ],
    "repo": "https://github.com/AparCode/maara-archive",
    "demo": "",
    "metrics": [
      "Saved results: dense top-1 19/20, MRR 0.963; BM25 top-1 12/20, MRR 0.727; hybrid top-1 16/20, MRR 0.877.",
      "All three methods returned a relevant result in the top five for 20/20 queries."
    ],
    "contributions": [
      "Reused the existing function extraction and index, then implemented pure-Python BM25 and reciprocal rank fusion (RRF).",
      "Compared ChromaDB/Ollama dense retrieval with BM25 and hybrid search over 20 queries and 29 source-code chunks."
    ],
    "verificationNote": "Relevance meant any chunk from the expected buggy file, not the exact faulty function. Dense search outperformed hybrid on this small benchmark; it does not establish improved repair success or broader generalization."
  },
  {
    "id": "moody",
    "title": "Mood-y",
    "cats": [
      "ai",
      "music"
    ],
    "context": "Team of 3 · March 2026 – May 2026",
    "summary": "A team voice-to-music recommender. I built SVM and CNN experiments and concurrent model-training workflows.",
    "description": "Mood-y uses a voice recording to predict an emotion and suggest music. Our three-person team combined 112 Librosa features, eight RAVDESS emotion labels, and a FastAPI/React app with content-based music ranking. My work focused on the SVM notebook, a CNN experiment, and concurrent SVM/Random Forest training and evaluation; initial feature extraction, the Random Forest model, and full-stack integration were teammate contributions.",
    "skills": [
      "Python",
      "scikit-learn",
      "SVM",
      "CNN Experiments",
      "ProcessPoolExecutor",
      "Librosa",
      "FastAPI / React (team)"
    ],
    "thumb": "images/logo/moody-logo.png",
    "media": [],
    "repo": "https://github.com/sadhvikoli/voice-mood-music-recommender",
    "demo": "",
    "metrics": [
      "Main team-reported SVM evaluation: 91.67% accuracy and 0.9162 F1 across eight emotion labels."
    ],
    "contributions": [
      "Implemented SVM experiments and explored a CNN approach.",
      "Used ProcessPoolExecutor to run two model-training/evaluation jobs concurrently, with up to eight workers; no speedup was measured."
    ],
    "skillsLabel": "Personal work and team stack",
    "verificationNote": "These are historical project results, not a claim of the best configuration or real-world performance. The random split was not actor-disjoint, some notebooks had preprocessing leakage, and recommendation quality was not validated."
  },
  {
    "id": "frequencyprint",
    "title": "FrequencyPrint",
    "cats": [
      "ai",
      "music"
    ],
    "context": "Individual capstone · January 2026 – May 2026",
    "summary": "My audio deepfake capstone: testing CNNs, uncovering dataset mismatch, and rebuilding the evaluation around realistic AI covers.",
    "description": "Can a model distinguish real music from an AI-generated vocal cover? For my individual capstone, I trained SimpleCNN, ResNet18, and ResNet34 on Librosa mel spectrograms using PyTorch. Near-perfect initial results failed on realistic AI covers, so I assembled a more representative dataset and retrained the models. I also built a FastAPI/browser inference prototype and presented the project at Imagine RIT’s Interactive Computer Zoo.",
    "skills": [
      "Python",
      "PyTorch",
      "Librosa",
      "Mel Spectrograms",
      "CNNs",
      "ResNet18 / ResNet34",
      "FastAPI",
      "Model Evaluation"
    ],
    "thumb": "images/logo/frequencyprint-logo.png",
    "media": [
      {
        "type": "youtube",
        "id": "N6JO_qRjtS8",
        "label": "FrequencyPrint demo"
      },
      {
        "type": "image",
        "src": "images/frequencyprint_demo.png",
        "alt": "FrequencyPrint demo screenshot"
      }
    ],
    "demo": "https://aparcode.github.io/frequency-print/",
    "repo": "https://github.com/AparCode/frequency-print",
    "metrics": [
      "Revised-data results — SimpleCNN: accuracy 53.8%, F1 0.400, AUC 0.472.",
      "ResNet18: accuracy 46.2%, F1 0.364, AUC 0.444.",
      "ResNet34: accuracy 61.5%, F1 0.286, AUC 0.444."
    ],
    "contributions": [
      "Implemented preprocessing for 32 kHz mono audio and 10-second clips, model training, and evaluation.",
      "Investigated dataset mismatch and overfitting, then tested real music against AI-cover examples."
    ],
    "verificationNote": "The highest revised accuracy came with weak F1 and AUC; this was not a reliable detector. The datasets changed, so these results are not an improvement on the same test set. Demo scores are not calibrated confidence, and live inference is unverified."
  },
  {
    "id": "orderup",
    "date": "March 2026",
    "title": "OrderUp",
    "cats": [
      "apps",
      "ai"
    ],
    "context": "Team of 4 · Hackathon · WiCHacks ’26",
    "summary": "A team restaurant simulator. I built the Gemini Java client and helped connect generated text to the JavaFX interface.",
    "description": "Our four-person WiCHacks team built OrderUp, a restaurant-management simulator. I implemented the Gemini Java API client, set up Maven, debugged JSON reading, and helped integrate generated text with the JavaFX interface. The team handled the wider simulator and background-task/retry workflow.",
    "skills": [
      "Java",
      "JavaFX",
      "Maven",
      "Google Gemini API",
      "XML",
      "JSON"
    ],
    "thumb": "images/logo/orderup-logo.png",
    "media": [
      {
        "type": "youtube",
        "id": "Hfh6DiiAWEU",
        "label": "OrderUp demo"
      },
      {
        "type": "image",
        "src": "images/orderup_demo.jpg",
        "alt": "OrderUp gameplay"
      },
      {
        "type": "image",
        "src": "images/orderup_demo_2.jpg",
        "alt": "OrderUp financial metrics"
      },
      {
        "type": "image",
        "src": "images/orderup_demo_3.jpg",
        "alt": "OrderUp Gemini output"
      }
    ],
    "repo": "",
    "demo": "",
    "metrics": [],
    "contributions": [
      "Implemented and debugged the API request and bundled-menu JSON workflow.",
      "Connected generated text to the JavaFX UI with the team."
    ],
    "verificationNote": "Prompts used the bundled menu catalog, not live player finances or business state. The prototype does not provide validated personalized business advice."
  },
  {
    "id": "underthesea",
    "date": "August–November 2025",
    "title": "XRLive: Under the Sea",
    "cats": [
      "gfx",
      "music"
    ],
    "context": "RIT Frameless Symposium",
    "summary": "I created TouchDesigner fabric and brush effects, explored webcam input, and composed audio for our underwater XR showcase.",
    "description": "Our XRLive team created underwater-themed projected visuals for the November 2025 Frameless XR Showcase. I developed TouchDesigner fabric and brush simulations, iterated shape and smoke effects, and explored an early OpenCV webcam prototype. I also composed music and six categories of sound effects in Ableton.",
    "skills": [
      "TouchDesigner",
      "OpenCV",
      "Interactive Visuals",
      "Ableton",
      "Sound Design"
    ],
    "thumb": "images/logo/underthesea-logo.png",
    "media": [
      {
        "type": "image",
        "src": "images/frameless.gif",
        "alt": "Under the Sea interactive projection"
      },
      {
        "type": "youtube",
        "id": "8niyMsKDXEo",
        "label": "Mystical Ocean · Music for XRLive: Under the Sea"
      }
    ],
    "repo": "https://github.com/alf9310/XRLive-VIP-Fall-2025",
    "demo": "",
    "metrics": [],
    "verificationNote": "The wider projection, shadow, and ripple systems were team work. Exact tracking-system integration and performance were not independently verified as my contributions."
  },
  {
    "id": "virtualcloset",
    "date": "November 2025",
    "title": "VirtualCloset",
    "cats": [
      "ai",
      "apps"
    ],
    "context": "Hackathon · HACK.COMS ’25",
    "summary": "A team wardrobe-assistant prototype. I built JavaFX/FXML frontend scaffolding, the closet interface, and navigation.",
    "description": "Our four-person HACK.COMS team explored Gemini-powered outfit suggestions with a JavaFX frontend and Python/FastAPI backend. I implemented frontend scaffolding, the closet-page interface, and navigation, and participated in collaborative integration debugging. A teammate completed the final frontend/backend connection.",
    "skills": [
      "Java",
      "JavaFX",
      "FXML",
      "Maven",
      "FastAPI / Gemini (team)",
      "SQLite / SQLAlchemy (team)"
    ],
    "thumb": "images/logo/virtualcloset-logo.png",
    "media": [],
    "repo": "",
    "demo": "",
    "metrics": [],
    "contributions": [
      "Built JavaFX/FXML UI scaffolding, closet-page controls, and navigation.",
      "Worked with teammates on integration and debugging."
    ],
    "skillsLabel": "Personal work and team stack",
    "verificationNote": "The closet CRUD API was backend-only; the UI and login retained placeholders. The prototype did not implement genuine authentication or user isolation."
  },
  {
    "id": "resopulse",
    "date": "August–December 2025",
    "title": "ResoPulse",
    "cats": [
      "music",
      "gfx"
    ],
    "context": "Team of 2 · Computer Animation course",
    "summary": "A two-person Three.js music visualizer. I built the reusable particle bursts and playback controls that turn audio peaks into motion.",
    "description": "For our two-person Computer Animation project, I implemented ResoPulse’s reusable 200-particle burst system with Three.js BufferGeometry, randomized velocities, intensity-based emission, and frame-delta updates. I also added playback controls and Vite/GitHub Pages configuration. My teammate, Thomas Vilar, built most of the app, including the Three.js scene, keyframed path, audio FFT/peak analysis, song upload, control panel, dynamic lighting, and later particle-burst refinements.",
    "skills": [
      "JavaScript",
      "THREE.js",
      "WebGL",
      "Vite",
      "HTML"
    ],
    "thumb": "images/logo/resopulse-logo.png",
    "media": [
      {
        "type": "youtube",
        "id": "yNfc7ALeUkM",
        "label": "ResoPulse demo"
      }
    ],
    "demo": "https://aparcode.github.io/resopulse/",
    "repo": "https://github.com/AparCode/resopulse",
    "metrics": [],
    "verificationNote": "Audio peaks drove visual effects; this was not a machine-learning or BPM-detection system. No frame-rate benchmark was measured."
  },
  {
    "id": "visualdove",
    "date": "February–May 2025",
    "title": "VisualDove",
    "cats": [
      "music",
      "gfx"
    ],
    "context": "Individual · Global Illumination final project",
    "summary": "I built a Python visualizer with 79 frequency-driven bars synchronized to audio-file playback.",
    "description": "VisualDove turns audio-file playback into synchronized visuals using Python, Librosa STFT analysis, NumPy, and Pygame. I built 79 frequency-driven bars for my individual course project. I separately explored triangle intersections, Phong shading, reflection, and transmission in a ray-tracer experiment.",
    "skills": [
      "Python",
      "Librosa",
      "STFT",
      "Pygame",
      "NumPy"
    ],
    "thumb": "images/logo/visualdove-logo.png",
    "media": [],
    "repo": "https://github.com/AparCode/visual-dove",
    "demo": "",
    "metrics": [],
    "verificationNote": "The ray tracer was not integrated into the visualizer. The final visualizer used file playback, not a live microphone or a complete global-illumination pipeline."
  },
  {
    "id": "virtualkaraoke",
    "date": "January–May 2025",
    "title": "XRLive: The Return of Virtual Karaoke",
    "cats": [
      "gfx",
      "music"
    ],
    "context": "Imagine RIT 2025",
    "summary": "I worked on avatar import, facial retargeting, and synchronization testing for our live motion-capture exhibit.",
    "description": "For XRLive’s 2025 Virtual Karaoke exhibit, I imported a Ready Player Me test avatar into Unreal Engine, worked with RADICAL Motion, and investigated eye/mouth morph-target retargeting and audio-motion synchronization. I explored Blueprint avatar selection and collaborated through Perforce and exhibit testing.",
    "skills": [
      "Unreal Engine",
      "RADICAL Motion",
      "ReadyPlayerMe",
      "Perforce",
      "Blueprints",
      "Motion Capture"
    ],
    "thumb": "images/logo/virtualkaraoke-logo.png",
    "media": [
      {
        "type": "vimeo",
        "id": "1084431994",
        "label": "Virtual Karaoke demo"
      }
    ],
    "repo": "",
    "demo": "",
    "metrics": [],
    "verificationNote": "Manual avatar selection was used; automatic switching remained unfinished, with drift and complex-pose limitations still present."
  },
  {
    "id": "myergbuddy",
    "date": "March 2025",
    "title": "MyErgBuddy",
    "cats": [
      "ai"
    ],
    "context": "Hackathon · WiCHacks 2025",
    "summary": "A team rowing-feedback prototype. I implemented landmark comparisons, modular pose checks, and Streamlit guidance.",
    "description": "For WiCHacks 2025, our three-person team used pretrained MediaPipe Pose and OpenCV to explore rowing-form feedback. I implemented horizontal landmark ordering and comparisons, modular pose-check code, and Streamlit guidance. The team’s broader workflow used geometric joint angles, hip-position calibration, and on-frame feedback.",
    "skills": [
      "Python",
      "MediaPipe",
      "OpenCV",
      "Pose Estimation",
      "Joint-Angle Analysis",
      "Streamlit"
    ],
    "thumb": "images/logo/myergbuddy-logo.png",
    "media": [
      {
        "type": "zoom",
        "src": "https://rit.zoom.us/clips/share/A2F3MRZPVzdPZTJLSFQ3NlBUd2VETnJxYzJRAQ",
        "label": "MyErgBuddy demo"
      }
    ],
    "repo": "https://github.com/Lilly-Rowland/WiCHacks2025",
    "demo": "",
    "metrics": [],
    "verificationNote": "This was a geometric feedback prototype, not a custom-trained pose model or validated coaching system. Camera viewpoint and landmark visibility affect the checks; the sequence experiment was not integrated."
  },
  {
    "id": "brickstein",
    "date": "February 2025",
    "title": "BrickStein",
    "cats": [
      "ai"
    ],
    "context": "Hackathon · BrickHack 11",
    "summary": "A team multimodal math tutor. I worked on screenshot cropping, image summarization, and LLM image input.",
    "description": "At BrickHack 11, our three-person team prototyped a math tutor combining image input, reasoning, and generated visual explanations. I implemented image summarization and the OpenCV rectangle/crop workflow, debugged screenshot handling, and added sample problems and README documentation. The team used LangGraph/GPT-4o, Streamlit/Flask, and Manim with text-to-speech.",
    "skills": [
      "Python",
      "OpenCV",
      "LLM Image Input",
      "GPT-4o / LangGraph (team)",
      "Manim (team)",
      "Streamlit / Flask (team)"
    ],
    "thumb": "images/logo/brickstein-logo.png",
    "media": [],
    "repo": "",
    "demo": "",
    "metrics": [],
    "skillsLabel": "Personal work and team stack",
    "verificationNote": "Textbook RAG remained a future idea. The full workflow has not been independently reproduced."
  },
  {
    "id": "securecheckup",
    "date": "November 2024",
    "title": "Secure Checkup",
    "cats": [
      "apps"
    ],
    "context": "Hackathon · HACK.COMS 2024",
    "summary": "A healthcare-data exploration prototype. I built a Flask JSON API proof of concept and SQL database helpers.",
    "description": "Our three-person HACK.COMS team explored demographic representation in healthcare datasets. I implemented a Flask JSON API proof of concept and mysql.connector database helpers. Teammates worked on the Oracle schema, Excel export workflow, Tableau charts, and static site.",
    "skills": [
      "Python",
      "Flask",
      "JSON APIs",
      "SQL",
      "mysql.connector",
      "Oracle / Tableau (team)"
    ],
    "thumb": "images/logo/securecheckup-logo.png",
    "media": [],
    "repo": "https://github.com/Szheng25/SecureCheckup",
    "demo": "",
    "metrics": [],
    "skillsLabel": "Personal work and team stack",
    "verificationNote": "The archived API was not integrated with healthcare data. The prototype did not establish clinical validity, fairness, compliance, or production security."
  },
  {
    "id": "acertainconvexhull",
    "date": "August–December 2024",
    "title": "A Certain Convex Hull",
    "cats": [
      "gfx"
    ],
    "context": "Team of 2 · Computational Geometry course",
    "summary": "An interactive geometry tool. I built the initial Jarvis March blueprint, draggable point input, and website.",
    "description": "For our two-person Computational Geometry project, I wrote an initial Python Jarvis March blueprint and input generator, then built the p5.js canvas, draggable points, and surrounding website. My teammate, Evan Prizel, added the matrix transformations and ported the final JavaScript implementation; together, we developed the stepwise hull visualization with pseudocode.",
    "skills": [
      "Python",
      "JavaScript",
      "p5.js",
      "HTML / CSS",
      "Computational Geometry"
    ],
    "thumb": "images/logo/acertainconvexhull-logo.png",
    "media": [],
    "demo": "https://aparcode.github.io/acertainconvexhull/",
    "repo": "https://github.com/AparCode/acertainconvexhull",
    "metrics": [],
    "verificationNote": "Limited algorithm checks covered triangle and square inputs. Collinear points could leave redundant hull vertices; no speedup was measured."
  },
  {
    "id": "echoflower",
    "date": "November–December 2024",
    "title": "Undertale Echo Flower Recreation",
    "cats": [
      "gfx"
    ],
    "context": "Computer Graphics final",
    "summary": "A two-person WebGPU scene project. I developed procedural flowers and worked on color, texture, and terrain experiments.",
    "description": "For our Computer Graphics final, I worked on an Undertale-inspired Echo Flower scene using JavaScript and WebGPU. My contributions included L-system-inspired flower generation and debugging, early character work, color/texture integration, and terrain/path experiments. The final scene also used teammate-created terrain and a third-party character mesh.",
    "skills": [
      "JavaScript",
      "WebGPU",
      "HTML"
    ],
    "thumb": "images/logo/echoflower-logo.png",
    "media": [],
    "repo": "https://github.com/jltlm/echo-flower-scene",
    "demo": "",
    "metrics": [],
    "verificationNote": "Placement and camera behavior remained incomplete. The final terrain and character mesh were not my original assets."
  },
  {
    "id": "spotiphy",
    "date": "January–April 2023",
    "title": "Spotiphy",
    "cats": [
      "music",
      "apps"
    ],
    "context": "Principles of Data Management",
    "summary": "A team PostgreSQL music catalog. I built CLI updates and SQL queries for collections, artist rankings, and genre releases.",
    "description": "Our four-person team built Spotiphy, a relational music catalog with social features, collections, and rule-based recommendations. I updated the Python/PostgreSQL CLI and login flow, implemented collection counts and top-ten artist rankings, and wrote a top-five genre query by album-release month.",
    "skills": [
      "Python",
      "PostgreSQL",
      "SQL",
      "psycopg2",
      "SSH"
    ],
    "thumb": "images/logo/spotiphy-logo.png",
    "media": [],
    "repo": "https://github.com/BuxoGabriel/Spotiphy",
    "demo": "",
    "metrics": [],
    "verificationNote": "The genre query counted releases, not listening popularity. This was a database course prototype, not a streaming service or learned recommendation model; authentication and combined queries had limitations."
  },
  {
    "id": "fibonacci",
    "date": "August–December 2022",
    "title": "Fibonacci Watch Store",
    "cats": [
      "apps"
    ],
    "context": "Team of 5 · SWEN 261 course project",
    "summary": "A team watch-store prototype. I implemented product updates, registration, and navigation/UI styling.",
    "description": "Our five-person team built Fibonacci over four sprints with an Angular/TypeScript frontend and Java/Spring Boot REST backend using DAO-based JSON persistence. My contributions covered product-update and registration functionality, plus navigation and UI styling with Angular Bootstrap.",
    "skills": [
      "Java",
      "Spring Boot",
      "REST APIs",
      "Maven",
      "Angular",
      "TypeScript",
      "Bootstrap"
    ],
    "thumb": "images/logo/fibonacci-logo.png",
    "media": [],
    "repo": "https://github.com/AparCode/fibonacci",
    "demo": "",
    "metrics": [],
    "verificationNote": "This was a course prototype, not a production commerce system. Authentication and payment handling were not production-ready. The public repository now runs the backend and Angular test suites in GitHub Actions; the coverage figures in our design document are team-reported course results."
  },
  {
    "id": "areyousocialdistancing",
    "date": "July–August 2020",
    "title": "Are You Social Distancing?",
    "cats": [
      "ai"
    ],
    "context": "MIT Beaver Works Summer Institute · Team of 6",
    "summary": "An early team mask-classification prototype. I worked on webcam/video input, face-crop integration, and CLI controls.",
    "description": "For MIT BWSI CogWorks in summer 2020, our six-person team combined a pretrained FaceNet face detector with a binary mask classifier using PyTorch/MyNN and OpenCV. I contributed webcam/video processing, face-crop integration experiments, and CLI input and shutdown handling. I later analyzed this same collaborative prototype in a Northeastern-mentored research report.",
    "skills": [
      "Python",
      "OpenCV",
      "NumPy",
      "PyTorch / MyNN (team)",
      "Video Processing"
    ],
    "thumb": "images/logo/areyousocialdistancing-logo.png",
    "media": [],
    "repo": "https://github.com/armaan-v924/are-you-social-distancing",
    "demo": "",
    "metrics": [],
    "verificationNote": "This detected faces and classified masks, not personal identity. False positives and missed detections remained; experimental distance estimation was disabled in the final display and did not validate six-foot monitoring."
  }
];

const SKILLS = [
  {
    "group": "Languages",
    "items": [
      "Python",
      "Java",
      "JavaScript / TypeScript",
      "SQL",
      "HTML / CSS"
    ]
  },
  {
    "group": "AI / ML",
    "items": [
      "PyTorch",
      "scikit-learn",
      "Object detection",
      "CLIP embeddings",
      "SVM / CNN experiments",
      "Model evaluation",
      "Librosa / audio ML"
    ]
  },
  {
    "group": "Retrieval & AI interfaces",
    "items": [
      "BM25",
      "Reciprocal rank fusion",
      "Retrieval evaluation",
      "ChromaDB / Ollama",
      "LLM API integration",
      "Streaming voice interfaces"
    ]
  },
  {
    "group": "Software & data",
    "items": [
      "FastAPI",
      "Flask",
      "JavaFX",
      "Streamlit",
      "REST APIs",
      "PostgreSQL / MySQL",
      "Git / Linux",
      "TensorBoard",
      "NumPy / Matplotlib"
    ]
  },
  {
    "group": "Graphics, audio & XR",
    "items": [
      "Three.js",
      "p5.js",
      "WebGPU",
      "Pygame",
      "TouchDesigner",
      "Unreal Engine",
      "Ableton"
    ]
  }
];

const EXPERIENCE = [
  {
    "kind": "work",
    "org": "Kitware",
    "role": "Computer Vision Intern",
    "when": "May – Aug 2024",
    "where": "Carrboro, NC",
    "logo": "images/logo/kitware-logo.png",
    "bullets": [
      "Fine-tuned YOLOX on COCO to investigate model integration, then trained YOLOX and implemented/trained an RT-DETR pipeline on a small-object detection dataset with PyTorch.",
      "Debugged data, annotation, and trainer issues; used TensorBoard and GPU training workflows to inspect experiments.",
      "Compared selected predictions with ground-truth annotations to understand detection errors and model behavior."
    ]
  },
  {
    "kind": "work",
    "org": "Griffiss Institute",
    "role": "AI Research Co-op",
    "when": "Jul – Dec 2023",
    "where": "Rome, NY",
    "logo": "images/logo/griffiss-logo.png",
    "bullets": [
      "Collected 20 images for each of 20 English homonyms and designed experiments exploring how pretrained CLIP RN50 and ViT-L/14 embeddings represent visually ambiguous meanings.",
      "Compared image-to-image and image-to-text cosine similarities using NumPy and Matplotlib heatmaps.",
      "Observed clearer image-to-image similarity structure and ambiguity in text prompts; documented qualitative findings without claiming classification accuracy or model equivalence."
    ]
  },
  {
    "kind": "research",
    "org": "Northeastern University",
    "role": "High-school research mentorship",
    "when": "High school",
    "where": "Remote mentorship",
    "logo": "images/logo/northeastern-logo.png",
    "bullets": [
      "Authored a literature review and research report analyzing the collaborative mask-classification prototype built during MIT BWSI.",
      "Documented false detections and sensitivity to lighting, viewpoint, and video playback. This was analysis of the same project, not a second independent implementation."
    ]
  },
  {
    "kind": "research",
    "org": "MIT Beaver Works Summer Institute",
    "role": "CogWorks participant",
    "when": "Summer 2020",
    "where": "",
    "logo": "images/logo/mit-logo.png",
    "bullets": [
      "Participated in a six-person summer capstone exploring face detection and mask classification.",
      "Contributed video-processing and CLI workflows to Are You Social Distancing?, listed in Projects; this was program participation, not employment or a degree."
    ]
  },
  {
    "kind": "music",
    "org": "Game Symphony Orchestra",
    "role": "Pianist",
    "when": "Jan 2022 – May 2026",
    "where": "RIT",
    "logo": "images/logo/gso-logo.png",
    "bullets": [
      "Played piano in every concert, bringing orchestral arrangements of video-game music to life."
    ]
  },
  {
    "kind": "lead",
    "org": "Women in Computing",
    "role": "Graduate Coordinator",
    "when": "May 2025 – May 2026",
    "where": "RIT",
    "logo": "images/logo/wic-logo.png",
    "bullets": [
      "As Graduate Coordinator, I organized social events for students to connect and share their experiences at RIT."
    ]
  },
  {
    "kind": "lead",
    "org": "Computing Organization for Multicultural Students",
    "role": "Public Relations Chair",
    "when": "May – Dec 2025",
    "where": "RIT",
    "logo": "images/logo/coms-logo.png",
    "bullets": [
      "I designed a COMS Connection newsletter template and created weekly posts, reels, and flyers for our events.",
      "I photographed and edited event recaps for Instagram and LinkedIn."
    ]
  },
  {
    "kind": "lead",
    "org": "RIT AI Club",
    "role": "Events Coordinator",
    "when": "May 2024 – May 2025",
    "where": "RIT",
    "logo": "images/logo/ai-logo.png",
    "bullets": [
      "I coordinated company visits to help students learn more about artificial intelligence."
    ]
  },
  {
    "kind": "lead",
    "org": "Sigma Sigma Sigma",
    "role": "Alumni Relations Chair",
    "when": "College",
    "where": "",
    "logo": "images/logo/sigma-logo.png",
    "bullets": [
      "Networked with alumni, designed monthly newsletters, and volunteered at events like Daffodil Day and park clean-ups."
    ]
  },
  {
    "kind": "lead",
    "org": "Computer Science House",
    "role": "Member",
    "when": "First two years of college",
    "where": "RIT",
    "logo": "images/logo/csh-logo.png",
    "bullets": [
      "Helped make the organization’s first yearbook; took part in events such as Music Jam."
    ]
  }
];

const EXPERIENCE_GROUPS = [
  {
    "title": "Industry",
    "kinds": [
      "work"
    ]
  },
  {
    "title": "Research",
    "kinds": [
      "research"
    ]
  },
  {
    "title": "Leadership & music",
    "kinds": [
      "music",
      "lead"
    ]
  }
];

const MUSIC_TRACKS = [
  {
    "type": "youtube",
    "id": "T4d-VksPOWI",
    "title": "I Remade EXO-KASE's \"Waking Up The City\" Highlight Medley Without Hearing It",
    "note": "I did my very first EXO-adjacent highlight medley challenge!",
    "published": "2026-11-25"
  },
  {
    "type": "youtube",
    "id": "1Kkh-ygSKVc",
    "title": "XLOV (Rui & Haru) - All Tied Up (Illumidove Remix)",
    "note": "Taking influence from amazing spooky tracks like Michael Jackson's \"Thriller\", I put a funky Halloween spin on an XLOV subunit track, \"All Tied Up\"",
    "published": "2026-10-30"
  },
  {
    "type": "youtube",
    "id": "_ntdW1TQzgE",
    "title": "I Remade AND2BLE's \"Sequence 02: Attraction\" Highlight Medley Without Hearing It",
    "note": "Had a lot of fun recreating five instrumentals from AND2BLE's highlight medley, especially the lead single.",
    "published": "2026-10-24"
  },
  {
    "type": "youtube",
    "id": "kmszaR_KIxs",
    "title": "I Remade NMIXX's \"Strange Muse\" Highlight Medley Without Hearing It",
    "note": "Another highlight medley challenge, this time with one of my favorite K-pop groups, NMIXX! I focused on making the instrumentals sound fuller and used their acapella medley to figure out the chords. These took forever, but I finished just in time for the album release!",
    "published": "2026-10-18"
  },
  {
    "type": "youtube",
    "id": "PUztTsoHwys",
    "title": "I Remade XLOV's [i=!] Highlight Medley Without Hearing It",
    "note": "Spent an entire weekend making instrumentals for five XLOV track snippets without hearing the originals! Since the album was coming out around Halloween, I gave most of them a spooky twist. Overall, I’m proud of how they turned out.",
    "published": "2026-10-11"
  },
  {
    "type": "youtube",
    "id": "Osx9m8qw5WM",
    "title": "XLOV (Hyun & Haru) - HIPS (Illumidove Remix)",
    "note": "Tried a fun Miami bass (well, kinda) take on HIPS! This started as one of the instrumentals from my XLOV highlight medley challenge. After sharing that first version, I finally got around to finishing it as a full remix.",
    "published": "2026-08-07"
  },
  {
    "type": "youtube",
    "id": "w5kdshXFYUc",
    "title": "Illumidove - Dub-Dummy",
    "note": "Here’s an older dubstep attempt I made for a production challenge!",
    "published": "2026-07-09"
  },
  {
    "type": "youtube",
    "id": "vo5q7d_7uNA",
    "title": "CHEN (EXO) - I Don't Even Mind (Illumidove Remix)",
    "note": "A short remix of my favorite song from Chen’s Last Scene album, made back in late 2022! I was still figuring out how to mix and master instruments, so the mixing is a little rough in places.",
    "published": "2026-07-06"
  },
  {
    "type": "youtube",
    "id": "FP6aoIGNwDU",
    "title": "Illumidove - CPU",
    "note": "An original rock instrumental I made for a music competition back in college. It’s a simple piece, but stick around until the end for a twist!",
    "published": "2026-07-01"
  },
  {
    "type": "youtube",
    "id": "yRPwJDyoVQs",
    "title": "Illumidove - Dark Sea (Frozen II OST Recomposition)",
    "note": "The first song I produced on my own, back in early 2022! We had just 72 hours to compose a piece for a school event, so I tried recomposing Dark Sea from Frozen II. I didn’t finish the whole thing in time, but I’m proud of what I made.",
    "published": "2026-05-25"
  },
  {
    "type": "youtube",
    "id": "QS2Q3e6uC1Q",
    "title": "CHANYEOL (EXO) - I'm on your side too (Revamped)",
    "note": "One of my older college projects! I took one of my favorite Chanyeol songs and added instruments to make it sound fuller.",
    "published": "2026-05-22"
  },
  {
    "type": "youtube",
    "id": "LTf-Illc0-c",
    "title": "I Remade XLOV's \"I,God\" Highlight Medley Without Hearing It",
    "note": "I kept seeing this challenge on YouTube and wanted to try it with XLOV! I made instrumentals using only the acapellas, then listened to the originals afterward. Theirs were better haha, but I was happy that I’d captured a similar vibe for most of the tracks!",
    "published": "2026-05-19"
  },
  {
    "type": "youtube",
    "id": "8niyMsKDXEo",
    "title": "Illumidove - Mystical Ocean",
    "note": "An original song I made for our XRLive: Under the Sea team project! I took inspiration from Waterfall from Undertale, Harvestella’s main theme, and a little bit of Dion Timmer’s Arcane.",
    "published": "2025-12-02"
  },
  {
    "type": "youtube",
    "id": "flLbu3QOog4",
    "title": "BAEKHYUN (EXO) - Elevator (Illumidove Remix) [Instrumental]",
    "note": "The instrumental version of my dreampop/rock take on Elevator! And if you’re wondering why one of the elevators in the artwork has a cowboy hat… just cause.",
    "published": "2025-05-22"
  },
  {
    "type": "youtube",
    "id": "HnWhDStoVg4",
    "title": "BAEKHYUN (EXO) - Elevator (Illumidove Remix)",
    "note": "I have a soft spot for Baekhyun’s brighter songs, so I wanted to try a dreampop/rock take on Elevator for fun! It was nice hearing him return to that brighter sound on the album.",
    "published": "2025-05-22"
  },
  {
    "type": "youtube",
    "id": "eoNdr-9P3PE",
    "title": "What's Up Danger (Spider-Verse) (Illumidove Remake)",
    "note": "This started as part of a scene re-score for my media composition final. I was proud of it, so I finished the remake for Into the Spider-Verse’s sixth anniversary — a little late, but better late than never! That original scene still gives me chills.",
    "published": "2024-12-20"
  },
  {
    "type": "youtube",
    "id": "iBb1N8qx750",
    "title": "Baekhyun (EXO) x Porter Robinson x Madeon - Woo, a Shelter (Mashup)",
    "note": "When I first heard Woo, its chords reminded me of Porter Robinson and Madeon’s Shelter, so I had to try putting them together! Both artists were a huge part of my EDM phase growing up. Making this felt like my childhood and current music tastes meeting.",
    "published": "2024-12-19"
  },
  {
    "type": "youtube",
    "id": "ctavdGMzwH0",
    "title": "EXO - Sweet Lies (Illumidove Remix)",
    "note": "Sweet Lies is one of my favorite EXO songs, so I wanted to try a different take on it for fun! I made it a little more upbeat while keeping the eerie, emotional feel I love about the original.",
    "published": "2024-12-09"
  },
  {
    "type": "youtube",
    "id": "JCC64BSihFs",
    "title": "EXO - Sweet Lies (Illumidove Remix) [Instrumental]",
    "note": "Here’s the instrumental version of my Sweet Lies remix! A little more upbeat, with that same eerie, emotional feel from one of my favorite EXO songs.",
    "published": "2024-12-09"
  }
];
