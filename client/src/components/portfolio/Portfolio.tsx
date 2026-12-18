import { projects } from '../../data/projectsData';
import type { Project } from '../../data/projectsData';
import ProjectIllustration from './ProjectIllustrations';
import ProjectActions from './ProjectActions';
import ClientWork from './ClientWork';
import './Portfolio.css';

function ProjectDetails({ project }: { project: Project }) {
    return <details className="work-details">
        <summary>
            Project details <span className="sr-only">for {project.name}</span>
            <span className="work-details-hint" aria-hidden="true">Design & technology</span>
            <span className="work-expand" aria-hidden="true">+</span>
        </summary>
        <div className="work-details-content">
            <div className={'work-overview' + (project.id === 'sales-agent' ? ' work-overview-illustrated' : '')}>
                <div>
                    <h4>{project.workflowLabel ?? 'How it works'}</h4>
                    <div className="work-flow">
                        <ol>{project.workflow.map(step => <li key={step}>{step}</li>)}</ol>
                        {project.workflowNote && <p className="work-current-build">{project.workflowNote}</p>}
                    </div>
                    {project.currentBuild && <p className="work-current-build">{project.currentBuild}</p>}
                    <p className="work-distinction">{project.engineeringDistinction}</p>
                </div>
                {project.id === 'sales-agent' && <ProjectIllustration id={project.id}/>}
            </div>
            <h4>Engineering decisions</h4>
            <ol className="work-engineering">{project.decisions.map(decision => <li key={decision}>{decision}</li>)}</ol>
            {project.stack && <div className="work-stack">
                <h4>Technology in context</h4>
                <dl>{project.stack.map(group => <div key={group.category}><dt>{group.category}</dt><dd>{group.items}</dd></div>)}</dl>
            </div>}
            <div className="work-verification"><h4>{project.id === 'sales-agent' ? 'Regression tests' : 'Project status'}</h4><p>{project.verification}</p></div>
            {project.next && <div className="work-next"><h4>Next step</h4><p>{project.next}</p></div>}
        </div>
    </details>;
}

function ProjectFeature({ project, index }: { project: Project; index: number }) {
    return <article id={'project-' + project.id} className={'work-feature work-feature-' + project.id} aria-labelledby={project.id + '-title'}>
        <div className="work-feature-heading">
            <p className="work-category"><span className="work-number" aria-hidden="true">0{index + 1}</span>{project.category}</p>
        </div>
        <div className="work-feature-main">
            <div className="work-copy">
                <h3 id={project.id + '-title'}>{project.name}</h3>
                <p className="work-tagline">{project.tagline}</p>
                <p className="work-description">{project.description}</p>
                <ul className="work-tech" aria-label={'Selected technologies for ' + project.name}>{project.tech.map(tech => <li key={tech}>{tech}</li>)}</ul>
            </div>
            {project.id === 'sales-agent' && project.demo
                ? <a className="agent-preview" href={project.demo} target="_blank" rel="noreferrer">
                    <img src="/images/moving-sales-agent.jpg" width={1734} height={907} alt="Try the Moving Services Sales Agent demo in Hebrew (opens in a new tab)"/>
                </a>
                : <ProjectIllustration id={project.id}/>}
        </div>
        <ProjectActions project={project}/>
        <ProjectDetails project={project}/>
    </article>;
}

export default function Portfolio() {
    return <>
        <section className="section projects-section" id="projects" aria-labelledby="projects-title">
            <div className="shell">
                <div className="work-introduction">
                    <div><p className="eyebrow">01 / Work</p><h2 id="projects-title">Selected Projects</h2></div>
                    <nav className="work-index" aria-label="Project index">
                        {projects.map(project => <a key={project.id} href={'#project-' + project.id}>
                            {project.id === 'sales-agent' ? 'Sales Agent' : project.name} <span aria-hidden="true">↘</span>
                        </a>)}
                    </nav>
                </div>
                <div className="work-features">{projects.map((project, index) => <ProjectFeature key={project.id} project={project} index={index}/>)}</div>
            </div>
        </section>
        <ClientWork />
    </>;
}
