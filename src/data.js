export const profile = {
  name: 'Hoh Kok Young',
  role: 'Software Engineer',
  company: 'The Software Practice',
  location: 'Singapore',
  email: 'kokyoung1520@gmail.com',
  github: 'https://github.com/hohkokyoung',
  linkedin: 'https://www.linkedin.com/in/kokyoung',
}

// The wheel, in order. `media` is what the card shows.
export const work = [
  {
    id: 'terraprev',
    title: 'terraprev',
    kind: 'Developer tool, infrastructure',
    year: '2026',
    tagline: 'See a Terraform stack’s architecture and AWS cost, every time you apply.',
    summary:
      'Point it at a terraform.tfstate, or at a plan before you apply it, and it draws the architecture, estimates the monthly AWS bill line by line from AWS’s own price list, and writes a brief for a CTO. It previews what a plan does to the bill, compares two stacks, and answers an AI assistant’s questions over MCP. It runs locally with no AWS account or credentials, and works with emulators like LocalStack.',
    highlights: [
      {
        title: 'Diagrams from real relationships',
        body: 'Arrows come from the state itself: load balancer targets, SQS triggers, SNS subscriptions and security-group rules, laid out by ELK. Pick a resource and every path to it lights up, like Internet → ALB → ASG → RDS.',
      },
      {
        title: 'Every dollar explained',
        body: 'Prices come from the AWS Price List API, filtered while streaming and cached, about 330 MB down to 3.5 MB. Each line shows quantity × unit price with its SKU, usage charges are sliders, and anything unpriced is listed, never counted as $0.',
      },
      {
        title: 'Preview a plan before applying it',
        body: 'Reads terraform show -json and marks what will be added, changed, replaced or destroyed, each with its monthly cost change. New resources have no ids yet, so their connections are traced through the plan’s references, module outputs and inputs. Tested against real Terraform 1.16 output.',
      },
      {
        title: 'Compare two stacks',
        body: 'Staging against prod, side by side: what only one has, what’s configured differently and what each costs, shown without a verdict. Plan previews and comparisons both write a Markdown summary ready to paste into a pull request.',
      },
      {
        title: 'Ways to save, and what moved the bill',
        body: 'Priced suggestions that remove nothing, like Graviton, gp3, arm64 Lambdas and 1-year reservations, each with its Terraform change. Every apply adds a point to the cost history, with what drove the change.',
      },
      {
        title: 'Ask your AI assistant',
        body: 'An MCP server gives Claude Code, Cursor and other assistants ten tools over the same code as the page: cost, findings, resource details, savings, plan previews and comparisons. Sensitive values never appear in its answers.',
      },
      {
        title: 'A brief that stays current',
        body: 'Executive summary, cost drivers and rule-based findings with fixes, as Markdown or PDF, byte-identical on any machine. A terraform wrapper rebuilds it on every apply, and live mode updates the page over SSE within a second.',
      },
    ],
    stack: ['TypeScript', 'React', 'React Flow', 'ELK', 'Hono', 'Node.js', 'MCP', 'AWS Price List API'],
    links: [{ label: 'Source', href: 'https://github.com/hohkokyoung/terraprev' }],
    // ?v= is each file's content hash (sha256, 8 chars): the files keep their names, so a new render needs a new
    // address or browsers keep playing the cached one. Update it whenever a file is replaced.
    media: { type: 'video', src: 'media/terraprev-promo.mp4?v=2baff007', hd: 'media/terraprev-promo-hd.mp4?v=9404a94b', poster: 'media/terraprev-poster.jpg?v=bad0024e', audio: true },
    gallery: {
      device: 'desktop',
      shots: [
        { src: 'media/terraprev-overview.jpg', thumb: 'media/terraprev-overview-thumb.jpg', caption: 'The diagram and the monthly cost by category' },
        { src: 'media/terraprev-select.jpg', thumb: 'media/terraprev-select-thumb.jpg', caption: 'A resource’s cost, line by line' },
        { src: 'media/terraprev-usage.jpg', thumb: 'media/terraprev-usage-thumb.jpg', caption: 'Usage sliders move the total' },
        { src: 'media/terraprev-flow.jpg', thumb: 'media/terraprev-flow-thumb.jpg', caption: 'Data flow: everything that can reach the app tier' },
        { src: 'media/terraprev-access.jpg', thumb: 'media/terraprev-access-thumb.jpg', caption: 'A Lambda’s IAM role drawn on the diagram' },
        { src: 'media/terraprev-report.jpg', thumb: 'media/terraprev-report-thumb.jpg', caption: 'The CTO brief' },
        { src: 'media/terraprev-report-cost.jpg', thumb: 'media/terraprev-report-cost-thumb.jpg', caption: 'What drives the bill' },
        { src: 'media/terraprev-findings.jpg', thumb: 'media/terraprev-findings-thumb.jpg', caption: 'Findings, each with a fix' },
        { src: 'media/terraprev-dark.jpg', thumb: 'media/terraprev-dark-thumb.jpg', caption: 'Dark mode' },
      ],
    },
    diagram: 'terraprev',
  },
  {
    id: 'pokerag',
    title: 'pokérag',
    kind: 'Web and mobile app, AI retrieval',
    year: '2026',
    tagline: 'A Pokédex with an assistant that cites its sources.',
    summary:
      'Browse all 1,025 Pokémon, build and grade teams, run damage and catch-rate calculations, and ask questions in plain English, on the web or on iOS and Android. Every answer cites the records it came from, and says so when the data can’t answer.',
    highlights: [
      {
        title: 'Plans, not prompts',
        body: 'Each question becomes one to six typed tool calls. A keyword planner handles confident cases, so a question costs at most three LLM calls and closed-form ones cost none.',
      },
      {
        title: 'SQL first, vectors for prose',
        body: 'Rankings, learnsets and matchups are exact SQL. Lore questions use pgvector and full-text search merged with Reciprocal Rank Fusion.',
      },
      {
        title: 'Cite or abstain',
        body: 'The model only sees numbered chunks and must cite them or decline. A labelled eval set grades plans, recall, citations and abstention.',
      },
      {
        title: 'Works without a key',
        body: 'Rankings, learn checks, type charts and damage results are written by code. With no LLM key, or on a 429 or timeout, it falls back to an extractive answer that quotes the chunks.',
      },
      {
        title: 'Local embeddings',
        body: 'About 9,500 chunks, a profile per Pokémon plus every English dex entry, embedded locally with bge-small under an HNSW index. No embedding API.',
      },
      {
        title: 'The whole site, on your phone',
        body: 'A Flutter app for iOS and Android with the Pokédex, Teams and their coach, Ask and every tool. It reads from your own pokérag server, through an API client generated from the backend’s OpenAPI spec.',
      },
      {
        title: 'Coaches that ask first',
        body: 'The team coach and damage-calc coach run on the same agent. They can propose set changes and drafts, but writes are gated in code behind the user’s click.',
      },
    ],
    stack: ['Next.js', 'React 19', 'Flutter', 'FastAPI', 'PostgreSQL', 'pgvector', 'Claude API'],
    links: [
      { label: 'Source', href: 'https://github.com/hohkokyoung/pokedex-rag' },
      { label: 'Full 2-minute tour', href: 'https://github.com/hohkokyoung/pokedex-rag/blob/main/docs/media/pokerag-tour.mp4' },
    ],
    media: { type: 'video', src: 'media/pokerag-promo.mp4?v=16a77575', hd: 'media/pokerag-promo-hd.mp4?v=8db0fbdd', poster: 'media/pokerag-poster.jpg?v=b8e63290', audio: true },
    gallery: {
      device: 'desktop',
      shots: [
        { src: 'media/pokerag-web-home.jpg', thumb: 'media/pokerag-web-home-thumb.jpg', caption: 'Home: team coach, damage calculator and lookups' },
        { src: 'media/pokerag-web-ask.jpg', thumb: 'media/pokerag-web-ask-thumb.jpg', caption: 'Ask: an answer with its citations' },
        { src: 'media/pokerag-web-garchomp.jpg', thumb: 'media/pokerag-web-garchomp-thumb.jpg', caption: 'A Pokémon’s detail page' },
        { src: 'media/pokerag-web-pokedex.jpg', thumb: 'media/pokerag-web-pokedex-thumb.jpg', caption: 'The Pokédex, all 1,025 species' },
        { src: 'media/pokerag-web-team.jpg', thumb: 'media/pokerag-web-team-thumb.jpg', caption: 'A team with its coach and rating' },
        { src: 'media/pokerag-app-pokedex.jpg', caption: 'The Pokédex on iPhone', device: 'phone' },
        { src: 'media/pokerag-app-garchomp.jpg?v=1769d7fe', caption: 'Garchomp on iPhone', device: 'phone' },
        { src: 'media/pokerag-app-team.jpg', caption: 'A team’s report on iPhone', device: 'phone' },
      ],
    },
    diagram: 'pokerag',
  },
  {
    id: 'snuggle',
    title: 'Snuggle',
    kind: 'Mobile app, full stack',
    year: '2026',
    tagline: 'A dating app whose rules are enforced by the database.',
    summary:
      'Swipe through a ranked deck of people nearby, match when a like is mutual, and chat in real time with typing indicators, photos and push notifications. Premium adds Boosts, Incognito, Rewind and advanced filters.',
    highlights: [
      {
        title: 'Security in Postgres',
        body: 'The app talks to Supabase directly for chat and photos, so premium, incognito and blocks are enforced with row-level security, not just API checks.',
      },
      {
        title: 'A fair Discover deck',
        body: 'One database function scores activity, distance, profile quality and newness, then damps popular profiles so attention spreads out.',
      },
      {
        title: 'Chat that feels instant',
        body: 'Messages are stored on the device, appear before the server confirms, and sync over one realtime channel per conversation.',
      },
      {
        title: 'Matches can’t be missed',
        body: 'The database creates a match the moment a like becomes mutual. Each pair is stored once in a fixed order, so simultaneous likes can’t duplicate it.',
      },
      {
        title: 'Premium that can’t be bypassed',
        body: 'Incognito is a row rule, hidden activity is blocked at the realtime channel, and a constraint makes a second free Boost impossible even with two requests at once.',
      },
      {
        title: 'Private photos',
        body: 'Every photo is served through a link that expires in an hour. Locked “Liked You” cards carry an encrypted token, not a user id, and every reveal is re-checked.',
      },
      {
        title: 'House rules as tests',
        body: 'Tests read the source: no hard-coded colours, no uncapped queries, no unsigned photos, no swallowed errors. They run after every edit through Claude Code hooks.',
      },
    ],
    stack: ['Flutter', 'Riverpod', 'FastAPI', 'Supabase', 'PostgreSQL', 'Redis', 'FCM'],
    links: [],
    note: 'Source is private. Happy to walk through it on a call.',
    media: { type: 'video', src: 'media/snuggle-demo.mp4', hd: 'media/snuggle-demo-hd.mp4', poster: 'media/snuggle-poster.jpg', audio: true },
    gallery: {
      device: 'phone',
      shots: [
        { src: 'media/snuggle-discover.jpg', caption: 'Discover' },
        { src: 'media/snuggle-details.jpg', caption: 'Profile details' },
        { src: 'media/snuggle-match.jpg', caption: 'It’s a match' },
        { src: 'media/snuggle-chat.jpg', caption: 'Chat' },
        { src: 'media/snuggle-activity.jpg', caption: 'Activity' },
        { src: 'media/snuggle-profile.jpg', caption: 'Your profile' },
        { src: 'media/snuggle-premium.jpg', caption: 'Premium' },
        { src: 'media/snuggle-filters.jpg', caption: 'Filters' },
      ],
    },
    diagram: 'snuggle',
  },
  {
    id: 'video-creator',
    title: 'Video Creator',
    kind: 'Creative tool, video pipeline',
    year: '2026',
    tagline: 'Topic in. Video out.',
    summary:
      'Give it a topic and get back a narrated, animated, captioned short, ready to post. Claude writes the script, I approve the story, and one command makes the rest on my Mac.',
    highlights: [
      {
        title: 'Right on cue',
        body: 'Every spoken word has a timestamp, so each picture lands on its word. Change a line and the scene retimes itself.',
      },
      {
        title: 'Wrong number? No video.',
        body: 'In news videos, every number must match a saved quote from its source, or the build stops.',
      },
      {
        title: 'Diagrams to 3D worlds',
        body: 'Every explainer scene is drawn in code with React and Three.js, not stock footage. New ones get built when a topic needs them.',
      },
      {
        title: 'Ready to post',
        body: 'Each video ships with its title, caption, description and cover.',
      },
    ],
    stack: ['Remotion', 'React', 'TypeScript', 'Three.js', 'Python', 'Kokoro TTS', 'Claude Code'],
    links: [
      { label: 'Source', href: 'https://github.com/hohkokyoung/video-creator' },
      { label: 'Watch a full one, 69 seconds', href: 'media/video-creator-ride-app.mp4?v=98024089' },
    ],
    media: { type: 'video', src: 'media/video-creator-promo.mp4?v=5bdd3215', hd: 'media/video-creator-promo-hd.mp4?v=baf2345a', poster: 'media/video-creator-poster.jpg?v=b6787c74', audio: true },
    gallery: {
      device: 'phone',
      shots: [
        { src: 'media/video-creator-cells.jpg?v=13c88f39', caption: 'Ride app: searching seven cells, not the whole city' },
        { src: 'media/video-creator-eta.jpg?v=f2961c71', caption: 'Ride app: the closest car isn’t the quickest' },
        { src: 'media/video-creator-convolution.jpg?v=0f26d027', caption: 'Neural network: one step of convolution, worked out' },
        { src: 'media/video-creator-phone.jpg?v=905223f9', caption: 'A made-up music app’s year in review' },
        { src: 'media/video-creator-globe.jpg?v=8de7583d', caption: 'What if Earth stopped: the globe, in 3D' },
        { src: 'media/video-creator-harbour.jpg?v=bb616882', caption: 'What if Earth stopped: the harbour, in 3D' },
      ],
    },
    diagram: 'videoCreator',
  },
  {
    id: 'ticket-rag',
    title: 'Ticket RAG',
    kind: 'AI retrieval, evaluation',
    year: '2026',
    tagline: 'Suggests a resolution for a new support ticket from 34,000 past ones.',
    summary:
      'Given a new ticket, it finds the most relevant historical tickets across several languages and drafts a resolution with an LLM. The interesting part is the measurement: retrieval and answers are scored against real resolutions.',
    highlights: [
      {
        title: 'Hybrid retrieval',
        body: 'Dense and BM25 search fused with Reciprocal Rank Fusion, with HyDE query expansion and MMR for diversity, then reranked by a cross-encoder.',
      },
      {
        title: 'Measured, not eyeballed',
        body: '70% category precision@1. Answers scored 4.38 / 5 by an LLM judge and 0.915 cosine similarity against human-written resolutions.',
      },
    ],
    stack: ['Python', 'Claude API', 'Groq', 'Vector DB', 'BM25', 'Cross-encoder'],
    links: [{ label: 'Source', href: 'https://github.com/hohkokyoung/ticket-rag' }],
    media: { type: 'visual', visual: 'rrf' },
  },
  {
    id: 'leap',
    title: 'SLA Land Portal',
    kind: 'Government platform, at work',
    year: '2022 – now',
    tagline: 'Singapore Land Authority’s platform for land sales and leases.',
    summary:
      'The Land Enhancement Administration Portal, intranet and internet, which modernised how the government sells State land and manages leases. I co-lead its development and maintenance at The Software Practice.',
    highlights: [
      {
        title: 'Real payments',
        body: 'Led the payment gateway integration that collects hundreds of thousands in land betterment charges via PayNow or fund transfer, with safeguards against unauthorised and duplicate payments.',
      },
      {
        title: 'Migrations without loss',
        body: 'Led migrations of 100,000+ records and files while keeping integrity and backwards compatibility.',
      },
      {
        title: 'Built to government standards',
        body: 'Input sanitisation, PII masking and compliance-aligned audit logging, with 80%+ test coverage and SonarQube in CI.',
      },
      {
        title: 'A pipeline that checks itself',
        body: 'GitLab Runner CI with SonarQube vulnerability and code-smell scans, Moq-isolated unit tests, and per-environment VM deployments.',
      },
      {
        title: 'Agents in the team’s workflow',
        body: 'Introduced an agentic development workflow to the team: 60% faster delivery and 20% fewer recurring tickets.',
      },
    ],
    stack: ['C#', 'ASP.NET Razor Pages', 'EF Core', 'MySQL', 'Alpine.js', 'AWS'],
    links: [{ label: 'Live site', href: 'https://app.sla.gov.sg/leap' }],
    media: { type: 'image', src: 'media/leap.jpg', alt: 'The Land Enhancement Administration Portal landing page' },
  },
  {
    id: 'stangent',
    title: 'Stangent',
    kind: 'Developer tooling, agents',
    year: '2026',
    tagline: 'A Claude Code workflow that turns a written spec into tested code.',
    summary:
      'An agentic development workflow that installs into any project. Agents are organised by role, not by stack: a planner, implementer, reviewer and docs writer hand work along a pipeline from spec to committed, tested code.',
    highlights: [
      {
        title: 'Catch it before coding',
        body: 'Checks a spec for contradictions and bootstraps architectural decisions before any code is written.',
      },
      {
        title: 'Grounded in the real schema',
        body: 'Reads the live database schema through DBHub MCP, so generated code matches the actual tables.',
      },
    ],
    stack: ['Claude Code', 'Multi-agent', 'MCP', 'Python'],
    links: [{ label: 'Source', href: 'https://github.com/hohkokyoung/stangent' }],
    media: { type: 'visual', visual: 'planner' },
  },
  {
    id: 'cyberbullying',
    title: 'Cyberbullying Detection',
    kind: 'Machine learning, final-year project',
    year: '2021',
    tagline: 'Flags cyberbullying on Twitter/X for Malaysian agencies and NGOs.',
    summary:
      'A year-long project built after interviews with victims, government agencies and NGOs. It streams tweets, flags likely cyberbullying, and lets agencies reach the people involved directly.',
    highlights: [
      {
        title: 'A model for how Malaysians write',
        body: 'A custom sentiment model trained on code-switched Malay–English text, reaching 88% recall.',
      },
      {
        title: 'Private by default',
        body: 'Traceable user information is encrypted with AES-256, with JWT authentication and role-based access.',
      },
      {
        title: 'Built with the people it serves',
        body: 'Requirements came from interviews with victims, agencies and NGOs. A D3.js map shows where incidents cluster so agencies can respond.',
      },
    ],
    stack: ['TensorFlow', 'scikit-learn', 'Flask', 'React', 'D3.js', 'MongoDB'],
    links: [{ label: 'Source', href: 'https://github.com/hohkokyoung/cyberbullying-detection-system' }],
    media: { type: 'visual', visual: 'map' },
    gallery: {
      device: 'desktop',
      shots: [
        { src: 'media/cds-dashboard-map.png', caption: 'Incidents by state on the dashboard map' },
        { src: 'media/cds-dashboard.png', caption: 'Dashboard: weekly statistics and incident trend' },
        { src: 'media/cds-messages.png', caption: 'A profile’s flagged incidents, with reply and dismiss actions' },
        { src: 'media/cds-support-messages.png', caption: 'Sending a private support message' },
        { src: 'media/cds-login.jpg', caption: 'Sign-in for agencies and NGOs' },
        { src: 'media/cds-system-architecture.png', caption: 'System architecture' },
      ],
    },
  },
]

export const experiences = [
  {
    company: 'The Software Practice',
    location: 'Singapore',
    role: 'Software Engineer',
    period: 'Sep 2022 – now',
    points: [
      'Co-lead Singapore Land Authority’s land portal',
      'Built its PayNow payment gateway',
      'Migrated 100,000+ records without loss',
      'Agentic workflow: 60% faster delivery',
      'CI/CD with SonarQube, 80%+ test coverage',
    ],
  },
  {
    company: 'Redsquare Software',
    location: 'Kuala Lumpur',
    role: 'Junior Software Engineer',
    period: 'Aug 2021 – Aug 2022',
    points: ['Built MyWheels, a used-car marketplace', 'Fixed N+1 queries, added SSR', 'Signed URLs for private files'],
  },
  {
    company: 'Redsquare Software',
    location: 'Kuala Lumpur',
    role: 'Software Engineer Intern',
    period: 'Jul 2020 – Nov 2020',
    points: ['Built a React Native talent-booking app', 'Made report generation 20% faster'],
  },
]

export const skills = [
  { group: 'Languages', items: 'Python, TypeScript, C#, Dart, SQL' },
  { group: 'Product', items: 'React, Next.js, Flutter, FastAPI, ASP.NET, Django' },
  { group: 'AI', items: 'Claude API, RAG, pgvector, multi-agent, LLM evals' },
  { group: 'Data and infra', items: 'PostgreSQL, MySQL, Supabase, Redis, AWS, Docker' },
]

export const education = [
  { degree: 'BSc (Hons) Software Engineering', school: 'Asia Pacific University × Staffordshire', note: 'First Class, Best Student Award, GPA 3.93', year: '2021' },
  { degree: 'Diploma in ICT, Software Engineering', school: 'Asia Pacific University', note: 'GPA 3.97', year: '2019' },
  { degree: 'AWS Solutions Architect, Associate', school: 'Amazon Web Services', year: '2022' },
  { degree: 'AWS Cloud Practitioner', school: 'Amazon Web Services', year: '2021' },
]
