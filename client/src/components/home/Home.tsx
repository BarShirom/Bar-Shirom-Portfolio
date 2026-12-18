import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { profile, education } from '../../data/profileData';
import type { TimelineEntry } from '../../data/profileData';
import { projects } from '../../data/projectsData';
import Portfolio from '../portfolio/Portfolio';
import AboutMe from '../aboutMe/AboutMe';
import Skills from '../skills/Skills';
import Contact from '../contact/Contact';
function Timeline({ entries }: {
    entries: TimelineEntry[];
}) {
    return <ol className="timeline">{entries.map(entry => <li key={entry.organization}>
    <p className="timeline-period">{entry.period}</p>
    <h3>{entry.title}</h3><p className="organization">{entry.organization}</p>
    {entry.detail && <p className="timeline-detail">{entry.detail}</p>}
  </li>)}</ol>;
}
export default function Home() {
    const agent = projects.find(project => project.id === 'sales-agent');
    return <>
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy shell">
        <h1 id="hero-title">
          <span className="hero-intro">Hi, I'm Bar Shirom</span>{' '}
          <span className="hero-role">Full-Stack Developer</span>{' '}
          <span className="hero-building">building AI-powered products</span>
        </h1>
        <div className="hero-actions">
          {agent?.demo && <a className="button" href={agent.demo} target="_blank" rel="noreferrer">
            Try the Moving Sales Agent <span aria-hidden="true">↗</span><span className="sr-only"> (Hebrew demo, opens in a new tab)</span>
          </a>}
          <a className="social-link" href={profile.github} target="_blank" rel="noreferrer"><FaGithub aria-hidden="true"/>GitHub <span className="sr-only">(opens in a new tab)</span></a>
          <a className="social-link" href={profile.linkedin} target="_blank" rel="noreferrer"><FaLinkedinIn aria-hidden="true"/>LinkedIn <span className="sr-only">(opens in a new tab)</span></a>
        </div>
      </div>
      <div className="hero-foot shell"><a href="#projects">Explore selected work <span aria-hidden="true">↓</span></a></div>
    </section>
    <Portfolio />
    <AboutMe />
    <section className="section shell" id="education" aria-labelledby="education-title">
      <div className="section-heading"><p className="eyebrow">03 / Learning</p><h2 id="education-title">Education & learning</h2></div>
      <Timeline entries={education}/>
    </section>
    <Skills />
    <Contact />
  </>;
}
