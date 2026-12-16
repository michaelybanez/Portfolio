// ===================== DATA =====================
// All content sourced from website-content.md

const DB = {

  caseStudies: [
    {
      id: 'productionTracking',
      title: 'Order to Delivery: Production Tracking for a Graphics Production Company',
      tagline: 'One record following a job from the order desk to the loading bay',
      pills: ['Product Design', 'Design System', 'B2B Web App'],
      role: 'Product Designer',
      industry: 'Graphics Production & Signage',
      image: './images/cs-gfx-01.png',
      cardImages: ['./images/cs-gfx-01.png', './images/cs-gfx-05.png', './images/cs-gfx-06.png'],
      galleryImages: [
        { image: './images/cs-gfx-01.png', title: 'The production board, and the station each job is sitting at' },
        { image: './images/cs-gfx-03.png', title: 'Job list with stage, material status and time on the floor' },
        { image: './images/cs-gfx-05.png', title: 'One job, and every stage change recorded against it' },
        { image: './images/cs-gfx-06.png', title: 'The same job in the office and at a station terminal' },
        { image: './images/cs-gfx-07.png', title: 'Empty, loading and error states for the job list' },
      ],
      overview: "A graphics production company making signage, billboards, laser cutouts and decals ran on one shared spreadsheet. The file could tell you a job existed. It could not tell you where that job was. Work moved through five stations, and a job's real position lived with whoever last touched it. I designed the web application that replaced the spreadsheet and the design system it was built on, working from the Product Owner's requirements through to engineering handover. Client work is under NDA, so the screens here are rebuilt. Same structures and states, with all client data replaced.",
      problem: {
        intro: 'A shared spreadsheet is not a bad system. It is a fast one, and the people using it were quick in it. The problem was what it could not hold: no record of what had happened to a job, no shared order of work, and no way to see that something had been sent back. Anyone who opened the file could edit any cell in it. The brief was to replace it without losing the speed people liked.',
        issues: [
          "A job's stage lived with whoever last touched it, not in the file",
          'The file recorded that a job existed, not what had happened to it',
          'Each station picked its own order of work, with no shared queue',
          'A job sent back for rework looked the same as one moving forward',
          'Everyone could edit everything, and there was no design system to build from',
        ]
      },
      process: [
        { step: '01', label: 'Followed a job, not a screen', desc: 'Walked real jobs through the shop with the Product Owner before drawing anything. Jobs did not go missing at the start. They went missing at the handoff between one station and the next.' },
        { step: '02', label: 'Used the stages the shop already had', desc: 'Took the stations, their names and their order from how the shop already worked rather than from a workflow a system would prefer. A job that skips finishing skips it on the board too.' },
        { step: '03', label: 'Made the board the main screen', desc: 'Put the production board in front of everything else instead of treating it as a report. It answers where a job is at a glance, and it is the screen people act in rather than the one they check afterwards.' },
        { step: '04', label: 'Designed the station screens for the floor', desc: 'Built the terminal screens for gloves, glare, distance and a machine several people share. Large targets, few actions per screen, and nothing that depends on remembering who logged in last. Drew the rework, blocked, permission and empty states in Figma before handover.' },
      ],
      outcome: [
        'The spreadsheet replaced as the record for jobs, stages and materials',
        'Every stage change recorded against the job, so its history can be read back',
        'One shared queue across the five stations, in place of each station keeping its own',
        'Rework and blocked-on-material shown as their own states, not as normal progress',
      ],
      reflection: "I kept asking where a job was and getting a person's name as the answer. The system was never meant to replace that person. It was meant to write down what they already knew, before they went home."
    },
    // ---------- 2 of 4 ----------
    {
      id: 'multiClinicPlatform',
      title: 'Four Roles, One Record: A Multi-Clinic Healthcare Platform',
      tagline: 'Patient, reception, clinical and management screens built from one design system',
      pills: ['Product Design', 'Multi-Role UX', 'Responsive Design'],
      role: 'Product Designer',
      industry: 'Healthcare — Multi-Clinic',
      image: './images/cs-clinic-05.png',
      cardImages: ['./images/cs-clinic-05.png', './images/cs-clinic-02.png', './images/cs-clinic-03.png'],
      galleryImages: [
        { image: './images/cs-clinic-05.png', title: 'One appointment, as each of the four roles sees it' },
        { image: './images/cs-clinic-02.png', title: 'Reception running the day: schedule, walk-ins and check-in' },
        { image: './images/cs-clinic-03.png', title: 'Clinician queue and result entry on a tablet' },
        { image: './images/cs-clinic-07.png', title: 'Permission and empty states, drawn per role' },
      ],
      overview: 'A healthcare group running several clinics needed one platform for four different jobs. Patients book and check in. Reception runs the day. Clinicians work through the schedule between rooms. Management looks across locations. I designed the four interfaces and the design system underneath them. Client work is under NDA, so the screens here are rebuilt. Same structures and states, with all client data replaced.',
      problem: {
        intro: 'The same appointment means four different things depending on who is reading it. A patient needs to know when and where. Reception needs the whole day at once and needs to change it quickly. A clinician needs the task in hand and nothing competing with it. Management needs patterns across clinics, not single appointments. Designing one of these is straightforward. Designing four over the same record is the actual work.',
        issues: [
          'Four audiences with conflicting needs on the same records',
          'Clinical staff working standing up and between rooms, not at a desk',
          'Information one role may see and another may not',
          'Several clinic locations running under one account',
          'No existing design system to build from',
        ]
      },
      process: [
        { step: '01', label: 'Designed reception day first', desc: 'Reception is the busiest and most constrained role, handling the schedule, walk-ins and check-in at the same time. Designing the hardest view first set the density and interaction rules the other three inherited.' },
        { step: '02', label: 'Kept clinical screens to the task in hand', desc: 'Built the queue and result entry for someone holding a tablet between rooms. Large targets, short paths, and nothing on screen that does not belong to the patient in front of them.' },
        { step: '03', label: 'Made the patient side the simplest thing in the system', desc: 'Patients are the only people using the product occasionally rather than daily. Their screens assume no familiarity, carry no density, and ask for one decision at a time.' },
        { step: '04', label: 'Built one design system for all four', desc: 'Authored shared components, variables and styles from scratch. Density and target sizes change by role, the components do not. Drew the permission and empty states per role before handover.' },
      ],
      outcome: [
        'Four role-specific interfaces delivered from a single design system',
        'Four role views designed over one appointment record, so nothing is entered twice',
        'Information scoped per role, so each sees only what it is allowed to',
        'Usable on phone, tablet and desktop, rather than desktop with a phone fallback',
      ],
      reflection: 'Designing for four roles is not designing four products. The work is deciding what they genuinely share, and then being strict about what they must not, which is almost always how much is on screen at once.'
    },
    // ---------- 3 of 4 ----------
    {
      id: 'aiAssistedWorkflow',
      title: "Designing with AI, and Where I Don't Use It",
      tagline: 'Where AI speeds the work up, and the decisions I keep out of it',
      pills: ['Design Process', 'AI-Assisted Workflow', 'Design Systems'],
      role: 'Product Designer',
      industry: 'Process — Multi-Project',
      image: './images/cs-ai-01.png',
      cardImages: ['./images/cs-ai-02.png', './images/cs-ai-01.png', './images/cs-ai-04.png'],
      galleryImages: [
        // { image: './images/cs-ai-01.png', title: 'A specification read against a design' },
        // { image: './images/cs-ai-02.png', title: 'Generated Figma script, and the design system it was written against' },
        // { image: './images/cs-ai-04.png', title: 'The generated output, before and after I corrected it by hand' },
      ],
      overview: 'How AI sits inside my work across projects. It reads specifications against my designs and finds the gaps. It writes build scripts for a design system that already exists. It does not decide anything. This is a process case study rather than a single client project, and the screens are rebuilt the same way as the others, with all client data replaced, because the work behind them ran on projects under NDA.',
      problem: {
        intro: 'AI is quick at the mechanical parts of design work and unreliable at the parts that need a decision. The difficulty is that the output looks equally finished either way. Everything below runs on one rule: AI may produce the work, but it does not choose the design.',
        issues: [
          'Specifications arrive with gaps and contradictions that are expensive to find during build',
          'Assembling a screen from an existing design system is repetitive manual work',
          'Generated output reads as finished whether or not it is correct',
          'A decision made by a model is one nobody can defend in a review',
          'Work that looks right and is wrong costs more than work that looks wrong',
        ]
      },
      process: [
        { step: '01', label: 'Read the specification against the design', desc: 'Claude Code checks a requirement document against my designs for gaps, contradictions and states nobody has handled. It returns a list of questions. I decide which are real, which are noise, and which go back to the Product Owner.' },
        { step: '02', label: 'Generate the build, not the design', desc: 'Once the components and rules are settled, Claude Code writes the Figma script against the design system that already exists. The system is the constraint. Generation assembles from it rather than inventing alongside it.' },
        { step: '03', label: 'Review every output before it is used', desc: 'Copilot checks the generated scripts in VS Code and I fix what it flags by hand. Nothing generated reaches a file without being read, because output that looks finished and output that is correct are not the same thing.' },
        { step: '04', label: 'Keep the decisions out of it', desc: 'The design decision itself, the trade-off and what it costs, the state nobody asked for, and the conversation with engineering and support. Those are the parts someone has to answer for.' },
      ],
      outcome: [
        'Specification gaps found before handover rather than during build',
        'Screens assembled from the design system faster, without drifting from it',
        'Every generated output read and corrected by hand before use',
        'The design decision stays with the designer',
      ],
      reflection: 'Ultimately I am the one who decides what design to use. AI shortens the distance between a decision and a built screen. It does not make the decision.'
    },
    // // ---------- 4 of 4 ----------
    // {
    //   id: 'transferEdgeCases',
    //   title: "When a Transfer Doesn't Go Through",
    //   tagline: 'The failure, delay and limit states of a mobile money transfer, built from components the product already had',
    //   pills: ['UI/UX Design', 'Edge Cases', 'Mobile'],
    //   role: 'UI/UX Designer',
    //   industry: 'Fintech — Mobile Payments',
    //   image: './images/cs-fin-04.png',
    //   cardImages: ['./images/cs-fin-04.png', './images/cs-fin-03.png', './images/cs-fin-07.png'],
    //   galleryImages: [
    //     { image: './images/cs-fin-02.png', title: 'The four screens when it works' },
    //     { image: './images/cs-fin-03.png', title: 'Pending, processing and settled' },
    //     { image: './images/cs-fin-04.png', title: 'Declined, not enough funds, and over the daily limit' },
    //     { image: './images/cs-fin-07.png', title: 'The same components, used for the failure states' },
    //   ],
    //   overview: "A money transfer is four screens when it works. I was asked to design what happens when it does not. The work covered three groups of states: transfers that are delayed, transfers the bank refuses, and transfers that would break a daily limit. All of it was built from the component library the product already had. Client work is under NDA, so the screens here are rebuilt. Same structures and states, with all client data replaced.",
    //   problem: {
    //     intro: 'Moving money is one of the few things people are anxious about before they start. A transfer that fails clearly is recoverable in thirty seconds. A transfer whose state is unclear is a support call. The brief was a transfer flow. The real work was everything that happens when it does not go to plan.',
    //     issues: [
    //       'Four screens on the happy path, with more states behind it than in front of it',
    //       'Failures that happen after the user has committed, not before',
    //       'Pending and declined look alike on a phone and mean opposite things',
    //       'Limits and holds that only appeared at submission, after the amount was entered',
    //       'An existing component library that the new states had to be built from, not around',
    //     ]
    //   },
    //   process: [
    //     { step: '01', label: 'Listed the states before drawing any screen', desc: 'Wrote out every state the flow could end up in before opening Figma. The list became the specification, so the awkward states were decided on purpose instead of found during build.' },
    //     { step: '02', label: 'Separated not yet from no', desc: 'Pending and declined feel the same and mean the opposite. One means wait and do nothing, the other means act now. They were given different wording, different weight and different buttons.' },
    //     { step: '03', label: 'Moved the limits to the front', desc: 'Daily limits and holds used to appear at submission. I moved them to the point of entry, so a transfer that cannot complete stops before the user has typed an amount and chosen a recipient.' },
    //     { step: '04', label: 'Built from the library that was already there', desc: 'Assembled every state from components the product already had, so the failure screens look native to it rather than bolted on. No new components went into the library.' },
    //   ],
    //   outcome: [
    //     'Delay, refusal and limit states specified before build instead of found during it',
    //     'Pending and declined given different wording, weight and actions',
    //     'Limits and holds shown at entry, before the user commits',
    //     'Every state assembled from existing components, with none added',
    //   ],
    //   reflection: 'Most of the design work in a payments product sits in the states nobody demos. Those are also the states that decide whether someone uses it a second time.'
    // },
    {
      id: 'FROM BRIEF TO DELIVERY',
      title: 'Turning a Marketing Brief Into a Complete Creative Campaign',
      tagline: 'A repeatable process turning briefs into strategic, production-ready creative',
      pills: ['Marketing Design', 'Campaign Strategy', 'Creative Execution'],
      role: 'Graphic and Visual Designer',
      industry: 'Multi-Industry Marketing',
      image: './images/cs-3-1.png',
      cardImages: ['./images/cs-3-1.png', './images/cs-3-2.png', './images/cs-3-3.png'],
      galleryImages: [
        { image: './images/cs-a-1.png', title: 'Website Banner' },
        { image: './images/cs-a-2.png', title: 'Meta Advertisement' },
        { image: './images/cs-a-3.png', title: 'Email Campaign' },
        { image: './images/cs-a-4.png', title: 'Digital Display Mockup' },
      ],
      // figmaLink: 'https://www.figma.com/design/3jt8lsuLeY7WoBKTMchNKs/Untitled?node-id=3-250&t=NHMWkpfvG82esHVc-1',
      overview: 'FROM BRIEF TO DELIVERY demonstrates how I approach marketing projects from the initial brief through strategy, creative development, refinement, and final delivery.',
      problem: {
        intro: 'Marketing projects often involve multiple objectives, stakeholders, deadlines, and deliverables. The challenge was to create a process that keeps creative work strategically aligned while moving efficiently from brief to final execution.',
        issues: [
          'Understand the objective and audience',
          'Define a clear communication strategy',
          'Explore the strongest creative direction',
          'Maintain consistency across deliverables',
          'Deliver work ready for real-world use',
        ]
      },
      process: [
        { step: '01', label: 'Understand the Brief', desc: 'The existing identity was distilled into its core visual characteristics, including typography, structured layouts, generous whitespace, confident imagery, restrained color, and clear hierarchy. These became the foundations for translating the brand into a digital environment.' },
        { step: '02', label: 'Define the Strategy', desc: 'Translate the brief into a focused communication strategy by identifying audience insights, defining the creative angle, and establishing a clear direction for execution.'},
        { step: '03', label: 'Explore the Concept', desc: 'Explore different creative directions, messaging approaches, and visual solutions to identify the strongest concept aligned with the marketing objective.'},
        { step: '04', label: 'Build the Creative', desc: 'Develop the selected direction into a cohesive visual system, applying brand principles across the required formats while maintaining clear hierarchy and messaging.'},
        { step: '05', label: 'Refine and Optimize', desc: 'Review the work against the original objective, incorporating feedback and refining the creative for clarity, consistency, and effectiveness.'},
        { step: '06', label: 'Deliver', desc: 'Prepare final assets and variations according to production specifications, ensuring everything is organized, polished, and ready for launch.'},
      ],
      outcome: [
        'Built a repeatable workflow from brief to final delivery.',
        'Connected marketing strategy with creative execution.',
        'Created a structured process for exploration, refinement, and iteration.',
        'Maintained clarity and consistency across campaign deliverables.',
        'Delivered production-ready creative aligned with the original objective.',
      ],
      reflection: "Strong marketing creative starts with understanding the problem. A structured process creates room for strategy, exploration, refinement, and efficient execution without losing sight of the original objective."
    },
    {
      id: 'GUILASONS',
      title: 'GUILASONS FURNITURE — Building a Brand Guide from Logo to Marketing Collateral',
      tagline: 'A consistent visual identity carried from logo design into practical marketing materials',
      pills: ['Brand Guide', 'Logo Design', 'Marketing Collateral'],
      role: 'Graphic and Visual Designer',
      industry: 'Furniture & Home',
      image: './images/cs-4-2.png',
      cardImages: ['./images/cs-4-3.png', './images/cs-4-1.png', './images/cs-4-2.png'],
      galleryImages: [
        { image: './images/brandidentity-logo-04.webp', title: 'Logo Identity' },
        { image: './images/printcollateral-brochure-01.webp', title: 'Brochure' },
        { image: './images/printcollateral-brochure-03.webp', title: 'Brochure' },
        { image: './images/brandidentity-letterhead-01.webp', title: 'Letterhead' }
      ],
      // figmaLink: 'https://www.figma.com/design/3jt8lsuLeY7WoBKTMchNKs/Untitled?node-id=3-250&t=NHMWkpfvG82esHVc-1',
      overview: 'The GUILASONS FURNITURE brand-guide project connects the logo identity with customer-facing materials, showing how the visual direction carries through print and marketing collateral.',
      problem: {
        intro: 'A logo needs to work as part of a recognizable brand, not as an isolated mark. The challenge was to carry the Guilasons identity into useful marketing and print materials while keeping each application clear and consistent.',
        issues: [
          'Establish a recognizable logo-led identity',
          'Keep visual elements consistent across applications',
          'Adapt the identity for business and marketing materials',
          'Make the collateral practical and easy to use',
        ]
      },
      process: [
        { step: '01', label: 'Establish the Identity', desc: 'Developed the logo as the core visual identifier for the furniture brand.' },
        { step: '02', label: 'Build Brand Applications', desc: 'Applied the identity to supporting brand materials, including business stationery.' },
        { step: '03', label: 'Extend Into Marketing', desc: 'Carried the visual direction into brochure and marketing collateral for customer communication.' },
      ],
      outcome: [
        'Created a connected identity spanning logo, stationery, and marketing materials.',
        'Applied a consistent visual direction across print touchpoints.',
        'Built a practical foundation for ongoing brand communication.',
      ],
      reflection: 'A useful brand guide connects the identity to the places customers encounter it. Extending the logo into practical marketing materials helps create consistency beyond the initial mark.'
    },
    {
      id: 'FOLLICA',
      title: 'FOLLICA — Designing a Performance Creative System for Paid Social',
      tagline: 'A campaign system turning an enrollment message into engaging, consistent creative.',
      pills: ['Performance Marketing', 'Art Direction', 'Meta Ads'],
      role: 'Graphic and Visual Designer',
      industry: 'Beauty & Personal Care',
      image: './images/follica.webp',
      cardImages: ['./images/follica.webp', './images/cs-2-2.png', './images/cs-2-3.png'],
      galleryImages: [
        { image: './images/cs-f-1.png', title: 'Benefit Focused' },
        { image: './images/cs-f-2.png', title: 'Problem-Solution' },
        { image: './images/cs-f-3.png', title: 'Product Demonstration' },
      ],
      // figmaLink: 'https://www.figma.com/design/3jt8lsuLeY7WoBKTMchNKs/Untitled?node-id=2-2&t=NHMWkpfvG82esHVc-1',
      overview: 'FOLLICA is a performance marketing project for a hair-care product designed for paid social. The project explored how different creative angles could communicate the same product benefit while maintaining strong brand consistency, product clarity, and conversion-focused visual hierarchy.',
      problem: {
        intro: 'Paid social creatives have only seconds to earn attention. The challenge was to develop advertising concepts that could quickly communicate what the product does while testing different motivations, from transformation and product benefits to problem-solving and direct-response messaging.',
        issues: [
          'Stop the scroll quickly',
          'Communicate the product clearly',
          'Create multiple messaging angles',
          'Maintain consistent brand recognition',
          'Design for fast consumption',
          'Build clear CTA hierarchy',
        ]
      },
      process: [
        { step: '01', label: 'Define the Creative Territory', desc: 'Established a bold visual direction designed for fast-moving social feeds, combining premium beauty imagery with direct-response advertising principles.' },
        { step: '02', label: ' Build Multiple Creative Angles', desc: 'Developed distinct messaging concepts around - Outcome, Problem, Product Demonstration, Benefits, Routine, and Direct Response' },
        { step: '03', label: 'Create a Flexible System', desc: 'Designed a repeatable visual system that could support multiple ad variations without losing brand recognition.' },
      ],
      outcome: [
        'Built a performance-focused creative system for paid social.',
        'Developed multiple messaging angles around a single product.',
        'Created flexible ad variations for ongoing creative testing.',
        'Balanced brand consistency with performance-driven experimentation.',
        'Established a scalable foundation for iteration and optimization.',
      ],
      reflection: "This project reinforced the importance of treating paid advertising creative as a system rather than a single finished asset. Strong performance design requires a balance between brand consistency and experimentation—giving different messages and creative ideas room to compete while maintaining a recognizable visual identity."
    },
    {
      id: 'STRANGE WATER',
      title: 'STRANGE WATER — Building an Ecommerce Product Content System',
      tagline: 'A product story balancing refreshment, clear benefits, and a distinctive visual identity',
      pills: ['Ecommerce', 'Product Marketing', 'Visual Design'],
      role: 'Graphic and Visual Designer',
      industry: 'Food & Beverage',
      image: './images/ecommerce-productimage-02.webp',
      cardImages: ['./images/ecommerce-productimage-04.webp', './images/ecommerce-productimage-05.webp', './images/ecommerce-productimage-02.webp'],
      galleryImages: [
        { image: './images/ecommerce-productimage-01.webp', title: 'Product Image 1' },
        { image: './images/ecommerce-productimage-02.webp', title: 'Product Image 2' },
        { image: './images/ecommerce-productimage-03.webp', title: 'Product Image 3' }
      ],
      // figmaLink: 'https://www.figma.com/design/3jt8lsuLeY7WoBKTMchNKs/Untitled?node-id=3-250&t=NHMWkpfvG82esHVc-1',
      overview: 'STRANGE WATER is a product-content project for a sparkling coconut water brand. The work presents the drink through lifestyle imagery, product details, and benefit-led messaging for ecommerce.',
      problem: {
        intro: 'Ecommerce product content needs to make a product appealing while helping shoppers quickly understand what it is and why it stands out. The challenge was to build a clear, consistent story across product imagery and supporting information.',
        issues: [
          'Show the product clearly and consistently',
          'Communicate the coconut water story at a glance',
          'Present product benefits in an easy-to-scan format',
          'Create visual variety while maintaining brand recognition',
        ]
      },
      process: [
        { step: '01', label: 'Clarify the Product Story', desc: 'Focused the messaging on the product, its coconut water identity, and the refreshment it offers.' },
        { step: '02', label: 'Build the Visual Direction', desc: 'Paired a distinctive green palette and expressive typography with product-focused imagery.' },
        { step: '03', label: 'Create Ecommerce Content', desc: 'Organized lifestyle imagery, product details, and benefit messaging into a cohesive set of product visuals.' },
      ],
      outcome: [
        'Created a cohesive set of ecommerce product visuals.',
        'Balanced lifestyle imagery with clear product information.',
        'Made key product benefits easy to scan.',
        'Established a distinctive, consistent visual direction.',
      ],
      reflection: 'Effective ecommerce content combines a compelling product story with practical information. A consistent visual system helps shoppers recognize the brand while giving each product detail a clear role.'
    }
  ],

  visualWorks: [
    { category: 'Branding & Visual Identity', span: '4x3', title: 'Smadar Events Business Card Mockup', url: './images/brandidentity-businesscard-02.webp' },
    { category: 'Branding & Visual Identity', span: '4x3', title: 'Smadar Events Logo Mockup', url: './images/brandidentity-logomockup-04.webp' },
    { category: 'Branding & Visual Identity', span: '4x3', title: 'Stitch BKLYN Business Card Mockup', url: './images/brandidentity-businesscard-01.webp' },
    { category: 'Branding & Visual Identity', span: '3x3', title: 'Stitch BKLYN Brand Mockup', url: './images/brandidentity-logomockup-03.webp' },
    { category: 'Branding & Visual Identity', span: '3x3', title: 'Guilasons Furniture Brand Mockup', url: './images/brandidentity-logomockup-02.webp' },
    { category: 'Branding & Visual Identity', span: '3x3', title: 'Jade Cotton & Hook Brand Mockup', url: './images/brandidentity-logomockup-01.webp' },
    { category: 'Branding & Visual Identity', span: '3x3', title: 'Stitch BKLYN Logo', url: './images/brandidentity-logo-02.webp' },
    { category: 'Branding & Visual Identity', span: '3x3', title: 'Stitch BKLYN Logo Variant', url: './images/brandidentity-logo-01.webp' },
    { category: 'Branding & Visual Identity', span: '3x3', title: 'Guilasons Furniture Logo', url: './images/brandidentity-logo-04.webp' },
    { category: 'Branding & Visual Identity', span: '3x3', title: 'Jade Cotton & Hook Logo', url: './images/brandidentity-logo-03.webp' },
    { category: 'Branding & Visual Identity', span: '3x3', title: 'VP & D Logo', url: './images/brandidentity-logo-05.png' },
    { category: 'Branding & Visual Identity', span: '3x4', title: 'Letterhead', url: './images/lh-02.webp' },
    { category: 'Branding & Visual Identity', span: '3x4', title: 'Guilasons Furniture Letterhead', url: './images/brandidentity-letterhead-01.webp' },
    { category: 'Social Media', span: '3x3', title: 'Social Media Feed Post', url: './images/socialmedia-feedpost-04.webp' },
    { category: 'Social Media', span: '4x3', title: 'Scuba Diving Feed Post', url: './images/socialmedia-feedpost-03.webp' },
    { category: 'Social Media', span: '3x3', title: 'Halloween Feed Post', url: './images/socialmedia-feedpost-02.webp' },
    { category: 'Social Media', span: '3x4', title: 'Social Media Feed Post', url: './images/6.jpg' },
    { category: 'Social Media', span: '3x3', title: 'Buffet Feed Post', url: './images/socialmedia-feedpost-01.webp' },
    { category: 'Digital Marketing & Advertising', span: '4x3', title: 'AERA Air Fryer Website Banner', url: './images/3.png' },
    { category: 'Digital Marketing & Advertising', span: '4x3', title: 'FOLLICA Website Banner', url: './images/social-media-post.png' },
    { category: 'Digital Marketing & Advertising', span: '4x3', title: 'AERA Air Fryer Email Campaign', url: './images/cs-a-3.png' },
    { category: 'Digital Marketing & Advertising', span: '3x4', title: 'Holiday Email Campaign', url: './images/em-01.webp' },
    { category: 'Digital Marketing & Advertising', span: '3x4', title: 'Little Grove Campaign', url: './images/1.png' },
    { category: 'Digital Marketing & Advertising', span: '3x4', title: 'Follica Campaign', url: './images/2.png' },
    { category: 'Digital Marketing & Advertising', span: '3x4', title: 'Chinese New Year Campaign', url: './images/ci-01.webp' },
    { category: 'Ecommerce & Product Graphics', span: '3x3', title: 'Product Image 01', url: './images/ecommerce-productimage-01.webp' },
    { category: 'Ecommerce & Product Graphics', span: '3x3', title: 'Product Image 02', url: './images/ecommerce-productimage-02.webp' },
    { category: 'Ecommerce & Product Graphics', span: '3x3', title: 'Product Image 03', url: './images/ecommerce-productimage-03.webp' },
    { category: 'Ecommerce & Product Graphics', span: '3x3', title: 'Product Image 04', url: './images/ecommerce-productimage-04.webp' },
    { category: 'Ecommerce & Product Graphics', span: '3x3', title: 'Product Image 05', url: './images/ecommerce-productimage-05.webp' },
    { category: 'Ecommerce & Product Graphics', span: '3x3', title: 'Product Image 06', url: './images/ecommerce-productimage-06.webp' },
    { category: 'Ecommerce & Product Graphics', span: '3x3', title: 'Product Image 07', url: './images/ecommerce-productimage-07.webp' },
    { category: 'Ecommerce & Product Graphics', span: '3x3', title: 'Product Image 08', url: './images/ecommerce-productimage-08.webp' },
    { category: 'Ecommerce & Product Graphics', span: '3x3', title: 'Product Image 09', url: './images/ecommerce-productimage-09.webp' },
    { category: 'Ecommerce & Product Graphics', span: '3x3', title: 'Product Image 10', url: './images/ecommerce-productimage-10.webp' },
    { category: 'Ecommerce & Product Graphics', span: '3x3', title: 'Product Image 11', url: './images/ecommerce-productimage-11.webp' },
    { category: 'Ecommerce & Product Graphics', span: '3x3', title: 'Product Image 12', url: './images/ecommerce-productimage-12.webp' },
    { category: 'Ecommerce & Product Graphics', span: '3x4', title: 'Ecommerce Brand Content', url: './images/ecommerce-ebc-01.webp' },
    { category: 'Ecommerce & Product Graphics', span: '3x4', title: 'Ecommerce Brand Content', url: './images/ecommerce-ebc-02.webp' },
    { category: 'Print & Marketing Collateral', span: '4x3', title: 'Guilasons Furniture Brochure - Cover', url: './images/printcollateral-brochure-01.webp' },
    { category: 'Print & Marketing Collateral', span: '4x3', title: 'Guilasons Furniture Brochure', url: './images/printcollateral-brochure-02.webp' },
    { category: 'Print & Marketing Collateral', span: '4x3', title: 'Product Packaging', url: './images/printcollateral-packaging-03.webp' },
    { category: 'Print & Marketing Collateral', span: '4x3', title: 'Product Packaging Variant', url: './images/printcollateral-packaging-02.webp' },
    { category: 'Print & Marketing Collateral', span: '3x3', title: 'Product Packaging Mockup', url: './images/printcollateral-packaging-01.webp' },
    { category: 'Print & Marketing Collateral', span: '3x3', title: 'Event Invitation', url: './images/7.jpg' },
    { category: 'Print & Marketing Collateral', span: '3x4', title: 'Guilasons Furniture Brochure', url: './images/printcollateral-brochure-03.webp' },
    { category: 'Print & Marketing Collateral', span: '3x4', title: 'Promotional Flyer', url: './images/printcollateral-flyer-01.webp' },
    { category: 'Print & Marketing Collateral', span: '3x4', title: 'Guilasons Furniture Brochure Cover', url: './images/printcollateral-brochure-04.webp' },
    { category: 'Print & Marketing Collateral', span: '3x4', title: 'Guilasons Furniture Brochure', url: './images/printcollateral-brochure-05.webp' },
    { category: 'Print & Marketing Collateral', span: '3x4', title: 'Guilasons Furniture Brochure', url: './images/printcollateral-brochure-06.webp' },
    { category: 'Print & Marketing Collateral', span: '3x4', title: 'Capability Statement Cover', url: './images/digitalmarketing-capabilitystatement-02.webp' },
    { category: 'Print & Marketing Collateral', span: '3x4', title: 'Capability Statement', url: './images/digitalmarketing-capabilitystatement-01.webp' },
    { category: 'Print & Marketing Collateral', span: '3x4', title: 'Marketing Materials', url: './images/visualassets-marketingcover-02.webp' },
    { category: 'Print & Marketing Collateral', span: '3x4', title: 'Product Image Cover', url: './images/visualassets-productimagecover-02.webp' },
    { category: 'Print & Marketing Collateral', span: '3x4', title: 'Product Image Cover', url: './images/visualassets-productimagecover-01.webp' },
    { category: 'Signage', span: '4x3', title: 'Acrylic Signage', url: './images/4.jpg' },
    { category: 'Signage', span: '4x3', title: 'Acrylic Signage', url: './images/8.jpg' },
  ]

};
