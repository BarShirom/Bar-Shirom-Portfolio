import './ClientWork.css';

const clients = [
    {
        id: 'rick',
        name: 'Rick & GO',
        url: 'https://rick-and-go.vercel.app/',
        description: 'I built a Hebrew website for a Tel Aviv moving and handyman business. Customers can browse services, request a quote on WhatsApp or call directly from their phone.',
        tech: ['React', 'TypeScript', 'Vite', 'CSS', 'React Icons', 'Vercel'],
        desktop: { width: 1440, height: 900, alt: 'Rick & GO homepage with a moving truck illustration and options to call or request a quote.' },
        mobile: { width: 390, height: 844, alt: 'Rick & GO on a phone with the WhatsApp and call buttons above the illustration.' },
    },
    {
        id: 'rata',
        name: 'Rata Engineering',
        url: 'https://rata-engineering.vercel.app/',
        description: 'I built a website for a civil engineer who manages and supervises construction projects. Visitors can choose their project type and start a WhatsApp inquiry with that detail already filled in.',
        tech: ['React', 'TypeScript', 'Vite', 'CSS', 'Vercel'],
        desktop: { width: 1424, height: 708, alt: 'Rata Engineering desktop homepage with a construction site and links to projects and WhatsApp.' },
        mobile: { width: 406, height: 844, alt: 'Rata Engineering mobile navigation, construction supervision services and contact options in Hebrew.' },
    },
];

type Client = typeof clients[number];

function WebsiteScreens({ client }: { client: Client }) {
    return <div className={'client-screens client-screens-' + client.id}>
        {(['desktop', 'mobile'] as const).map(size => {
            const src = '/images/' + client.id + '-' + size + '.jpg';
            return <a className={'client-' + size} key={size} href={src} target="_blank" rel="noreferrer"
                      aria-label={'View ' + client.name + ' ' + size + ' screenshot at full size (opens in a new tab)'}>
                <img {...client[size]} src={src} loading="lazy" decoding="async"/>
            </a>;
        })}
    </div>;
}

export default function ClientWork() {
    return <section className="section client-section" id="client-work" aria-labelledby="client-title">
        <div className="shell">
            <div className="section-heading">
                <p className="eyebrow">Freelance websites</p>
                <h2 id="client-title">Client Work</h2>
            </div>
            <div className="client-grid">
                {clients.map(client => <article key={client.id} aria-labelledby={client.id + '-title'}>
                    <WebsiteScreens client={client}/>
                    <div className="client-heading">
                        <h3 id={client.id + '-title'}>{client.name}</h3>
                        <a href={client.url} target="_blank" rel="noreferrer">
                            Visit site <span aria-hidden="true">↗</span>
                            <span className="sr-only"> for {client.name} (opens in a new tab)</span>
                        </a>
                    </div>
                    <p>{client.description}</p>
                    <ul aria-label={'Technologies for ' + client.name}>{client.tech.map(item => <li key={item}>{item}</li>)}</ul>
                </article>)}
            </div>
        </div>
    </section>;
}
