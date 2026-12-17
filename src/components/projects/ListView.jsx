import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projects } from '@/data/projects';

export default function ListView() {
  return (
    <ul className="project-list">
      {projects.map((p) => (
        <li key={p.slug}>
          <Link to={`/work/${p.slug}`} className="project-row">
            <span className="project-row-title">{p.title}</span>
            <span>{p.description}</span>
            <span className="mono">{p.stack.join(', ')}</span>
          </Link>
          <div className="project-row-links">
            {p.repos.map((r) => (
              <a key={r.href} className="link" href={r.href} target="_blank" rel="noreferrer">{r.label.replace(' repository', '')} <ArrowUpRight size={14} /></a>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}
