import { useState } from 'react';
import Reveal from '@/animations/Reveal';
import { allSkills, skillGroups } from '@/data/skills';
import { useMediaQuery } from '@/hooks/useMediaQuery';

/** Selected skills take the inner orbit; everything else waits on the outer one as dots. */
function Orbit({ group }) {
  const others = allSkills.filter((s) => !group.skills.includes(s));
  return (
    <div className="orbit" aria-hidden="true">
      <i className="orbit-ring orbit-ring-in" />
      <i className="orbit-ring orbit-ring-out" />
      <p className="orbit-core">{group.label}</p>
      {allSkills.map((skill) => {
        const inner = group.skills.includes(skill);
        const list = inner ? group.skills : others;
        const i = list.indexOf(skill);
        const angle = (i / list.length) * Math.PI * 2 - Math.PI / 2 + (inner ? 0.35 : 0);
        const rx = inner ? 34 : 47;
        const ry = inner ? 36 : 47;
        return (
          <span
            key={skill}
            className={`orbit-item ${inner ? 'is-in' : ''}`}
            style={{ left: `${50 + Math.cos(angle) * rx}%`, top: `${50 + Math.sin(angle) * ry}%` }}
          >
            <b>{skill}</b>
          </span>
        );
      })}
    </div>
  );
}

export default function Skills() {
  const [id, setId] = useState('frontend');
  const [showAll, setShowAll] = useState(false);
  const group = skillGroups.find((g) => g.id === id);
  const wide = useMediaQuery('(min-width: 900px)');

  return (
    <section id="skills" tabIndex={-1} className="section skills">
      <Reveal lines={['What I work', 'with.']} className="display" />
      <div className="skills-layout">
        <div className="skills-tabs" role="group" aria-label="Skill categories">
          {skillGroups.map((g) => (
            <button key={g.id} type="button" aria-pressed={g.id === id} onClick={() => setId(g.id)}>{g.label}</button>
          ))}
        </div>
        <div className="skills-stage">
          {wide && <Orbit group={group} />}
          <ul className={wide ? 'sr-only' : 'skill-chips'} key={id} aria-label={group.label}>
            {group.skills.map((s, i) => <li key={s} style={{ animationDelay: `${i * 45}ms` }}>{s}</li>)}
          </ul>
        </div>
      </div>
      <button type="button" className="link skills-all-toggle" aria-expanded={showAll} onClick={() => setShowAll((v) => !v)}>
        {showAll ? 'Hide the full list' : 'Show every skill as a list'}
      </button>
      {showAll && (
        <dl className="skills-all">
          {skillGroups.map((g) => <div key={g.id}><dt>{g.label}</dt><dd>{g.skills.join(', ')}</dd></div>)}
        </dl>
      )}
    </section>
  );
}
