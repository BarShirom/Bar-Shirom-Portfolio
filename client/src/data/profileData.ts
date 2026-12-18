export const profile = {
    name: 'Bar Shirom',
    email: 'shirombar@gmail.com',
    location: 'Bat Yam, Israel',
    github: 'https://github.com/BarShirom',
    linkedin: 'https://www.linkedin.com/in/bar-shirom/',
    headline: 'Full-Stack Developer building AI-powered products.',
    about: [
        'I’m a full-stack developer studying AI Engineering at the Hebrew University of Jerusalem. I build web applications with React, TypeScript and Node.js, and I’m exploring how language models can help people in their day-to-day work.',
        'My background in sales and support shapes how I build software. If a customer says a wardrobe might need to be dismantled, I want the mover to see that uncertainty before quoting a price. That distinction guided how I designed my sales agent.',
        'I also build websites for local businesses. For a moving company and a civil engineer, I designed the path from finding the right service to starting a conversation on WhatsApp.',
    ],
};
export interface TimelineEntry {
    title: string;
    organization: string;
    period: string;
    detail?: string;
}
export const education: TimelineEntry[] = [
    { title: 'AI Engineering professional program', organization: 'Hebrew University Executive Education', period: 'October 2026 – Present', detail: 'The program covers machine learning, deep learning, large language models (LLMs), retrieval-augmented generation (RAG), AI agents and deployment.' },
    { title: 'Full Stack Web Development', organization: 'Yaniv Arad, Tech Training Labs', period: 'January to April 2024 · 64 hours' },
    { title: 'Full Stack Web Development', organization: 'iNT College', period: 'July 2022 to July 2023 · 564 hours' },
    { title: 'B.A. Political Science & International Relations', organization: 'The Open University of Israel', period: 'October 2018 to October 2022' },
];
