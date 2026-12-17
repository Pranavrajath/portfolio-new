import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import Dialog from '@/components/common/Dialog';
import { getProject, projects } from '@/data/projects';
import NotFound from '@/pages/NotFound';

export default function ProjectDetail({ onClose }) {
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = getProject(slug);
  const index = projects.indexOf(project);
  const step = (d) => navigate(`/work/${projects[(index + d + projects.length) % projects.length].slug}`, { replace: true });

  useEffect(() => {
    if (!project) return undefined;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  });

  useEffect(() => { document.querySelector('.dialog')?.scrollTo(0, 0); }, [slug]);

  if (!project) return <NotFound />;

  return (
    <Dialog
      label={project.title}
      onClose={onClose}
      tint={project.tint}
      fxKey={slug}
      toolbar={(
        <div className="dialog-steps">
          <button type="button" className="btn btn-ghost" onClick={() => step(-1)}><ArrowLeft size={16} /> Previous</button>
          <button type="button" className="btn btn-ghost" onClick={() => step(1)}>Next <ArrowRight size={16} /></button>
        </div>
      )}
    >
      <article className="detail" key={project.slug}>
        <header>
          <h2>{project.title}</h2>
          <p>{project.description}</p>
        </header>
        <figure>
          <img src={project.image} alt={project.imageKind === 'screenshot' ? `Screenshot of ${project.title}` : `Cover artwork for ${project.title}`} />
          {project.imageSecondary && <img src={project.imageSecondary} alt={`Server artwork for ${project.title}`} />}
          {project.imageKind === 'cover' && <figcaption>Cover artwork, not a screenshot.</figcaption>}
        </figure>
        <div className="detail-grid">
          <section><h3>The problem</h3><p>{project.problem}</p></section>
          <section><h3>The solution</h3><p>{project.solution}</p></section>
          <section><h3>What it does</h3><ul>{project.features.map((f) => <li key={f}>{f}</li>)}</ul></section>
          <section>
            <h3>Built with</h3>
            <p className="mono">{project.stack.join(', ')}</p>
            {project.note && <p className="detail-note">{project.note}</p>}
          </section>
        </div>
        <div className="detail-actions">
          {project.live && <a className="btn btn-solid" href={project.live} target="_blank" rel="noreferrer">Visit live site <ArrowUpRight size={16} /></a>}
          {project.repos.map((r) => (
            <a key={r.href} className="btn btn-ghost" href={r.href} target="_blank" rel="noreferrer">{r.label} <ArrowUpRight size={16} /></a>
          ))}
        </div>
      </article>
    </Dialog>
  );
}
