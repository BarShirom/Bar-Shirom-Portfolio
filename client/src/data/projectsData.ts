export interface ProjectImage {
    src: string;
    caption: string;
    alt: string;
}

export interface Project {
    id: 'sales-agent' | 'ray' | 'ant';
    name: string;
    category: string;
    tagline: string;
    description: string;
    engineeringDistinction: string;
    currentBuild?: string;
    workflow: string[];
    workflowLabel?: string;
    workflowNote?: string;
    tech: string[];
    stack?: { category: string; items: string }[];
    source?: string;
    demo?: string;
    decisions: string[];
    verification: string;
    next?: string;
    featuredImage?: ProjectImage;
    gallery?: ProjectImage[];
}

const agentGallery: ProjectImage[] = [
    { src: '/images/agent-01-customer-conversation.jpg', caption: '01 / Customer conversation with follow-up questions.', alt: 'Hebrew demo conversation with a customer message and a follow up question about dropoff details.' },
    { src: '/images/agent-02-structured-lead.jpg', caption: '02 / Collected details and unanswered questions.', alt: 'Structured inventory, pickup and dropoff details, and requested date in the Hebrew demo.' },
    { src: '/images/agent-03-owner-pricing.jpg', caption: '03 / Partial estimate and items still needing a price.', alt: 'Owner pricing view with a 950 ILS partial subtotal and components requiring manual review.' },
    { src: '/images/agent-04-owner-finalization.jpg', caption: '04 / Owner review of the scope and final price.', alt: 'Owner finalization form with a 1200 ILS price and unchecked scope confirmations.' },
    { src: '/images/agent-05-accepted-awaiting-coordination.jpg', caption: '05 / Accepted quote awaiting scheduling.', alt: 'Accepted 1200 ILS quote and coordination summary, separate from the original partial subtotal.' },
];

export const projects: Project[] = [
    {
        id: 'sales-agent',
        name: 'Moving Services Sales Agent',
        category: 'Featured project · Applied AI',
        tagline: 'From a customer message to a moving quote.',
        description: 'I built a sales agent that reads a moving request in Hebrew, identifies missing details and asks follow-up questions. In the demo, you can play both sides of the conversation and review the quote as the mover.',
        engineeringDistinction: 'AI extracts the details. Pricing rules calculate costs. The mover approves the final quote.',
        currentBuild: 'The demo keeps conversations in memory for the session.',
        workflow: ['Customer message', 'Structured details', 'Pricing recommendation', 'Owner review & approval', 'Customer acceptance', 'Pending manual coordination'],
        workflowNote: 'Acceptance does not reserve a date or crew.',
        tech: ['React', 'TypeScript', 'Node.js / Express', 'OpenAI API', 'Zod', 'Docker', 'AWS'],
        stack: [
            { category: 'Interface', items: 'React, TypeScript, Vite and Hebrew RTL layouts.' },
            { category: 'API and extraction', items: 'Node.js, Express, OpenAI Responses API, Structured Outputs and Zod.' },
            { category: 'Tests and deployment', items: 'Node.js test runner, offline evaluations, Docker Compose, Caddy HTTPS, AWS Lightsail and ECR.' },
        ],
        source: 'https://github.com/BarShirom/moving-services-sales-agent',
        demo: 'https://sales.barshirom.com/',
        decisions: [
            'OpenAI Structured Outputs constrain extraction to a schema. Zod and domain checks validate values before updating the request. The app tracks missing details and chooses follow-up questions.',
            'Deterministic rules calculate supported costs. Unpriced work stays visible so the owner can confirm the full scope and final price before sending a quote.',
            'Versioned quotes bind acceptance to the approved scope. Acceptance creates a pending-coordination summary without reserving a date or crew.',
            'Docker Compose packages the interface and API for the AWS Lightsail demo, with images in ECR and Caddy serving HTTPS.',
        ],
        verification: 'Regression tests reject outdated quotes after move details change and require owner acknowledgement of unpriced work before finalizing a partial calculation. Offline tests use sample responses. Measuring live model accuracy requires separate evaluation.',
        next: 'Add persistent business records and external integrations for follow-up and coordination.',
        featuredImage: agentGallery[2],
        gallery: agentGallery,
    },
    {
        id: 'ray',
        name: 'Ray',
        category: 'Community care · Interactive map',
        tagline: 'Make stray cats visible.',
        description: 'I started Ray after feeding stray cats in my neighborhood. The map lets people share where they left food, flag a cat that needs help and see which reports have been resolved.',
        engineeringDistinction: 'A shared map helps volunteers see who is handling each report.',
        workflow: ['Pin a location', 'Post a report', 'Volunteer to help', 'Mark it resolved'],
        tech: ['React', 'TypeScript', 'Leaflet', 'Node.js / Express', 'MongoDB'],
        source: 'https://github.com/BarShirom/ray',
        demo: 'https://ray-opal.vercel.app/',
        stack: [
            { category: 'Map', items: 'React, TypeScript, Redux Toolkit and Leaflet.' },
            { category: 'Reports', items: 'Express, MongoDB, JWT and Cloudinary.' },
            { category: 'Development preview', items: 'PostgreSQL, PostGIS, Drizzle and private Amazon S3 storage.' },
        ],
        decisions: [
            'I used Leaflet to let people pinpoint a location and Redux Toolkit to keep the map and report filters in sync.',
            'A report can move from new to in progress to resolved. The person who posted it and the person helping can be different people.',
            'I’m testing feeding station logs separately from incident reports so a routine feeding does not open a new case.',
        ],
        verification: 'The public version has a report form and map. Feeding stations, spatial queries and private media storage are part of a separate development preview.',
        next: 'Finish checking the database migration and private image uploads before releasing the new version.',
    },
    {
        id: 'ant',
        name: 'ANT',
        category: 'Local services · Prototype',
        tagline: 'Helping customers find a local service provider.',
        description: 'I built a mobile-first prototype for local services. Customers can browse a service catalog, and businesses can register and specify what they offer and where they work.',
        engineeringDistinction: 'Service categories and coverage areas give each request a clear scope.',
        workflowLabel: 'Planned marketplace flow',
        workflow: ['Service request', 'Local providers', 'Offer review', 'Coordination'],
        tech: ['React', 'TypeScript', 'Vite', 'Supabase', 'PostgreSQL'],
        stack: [
            { category: 'Interface', items: 'React, TypeScript, Vite and React Router.' },
            { category: 'Accounts', items: 'Supabase Auth and user profiles.' },
            { category: 'Database', items: 'PostgreSQL migrations and row-level security policies.' },
        ],
        decisions: [
            'I divided business registration into smaller steps so providers could complete it on a phone.',
            'I modeled businesses, services and locations separately in PostgreSQL. A provider can cover several areas and offer more than one service.',
            'Supabase Auth identifies the user, and row-level security policies control which records they can access.',
        ],
        verification: 'Development is paused. The illustration shows how customers could compare offers and arrange a service in a future version.',
    },
];
