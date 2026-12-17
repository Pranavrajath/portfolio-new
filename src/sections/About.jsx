import { Download } from 'lucide-react';
import Reveal from '@/animations/Reveal';
import MagneticButton from '@/components/common/MagneticButton';
import { biography, education, experience, extras, profile } from '@/data/profile';

export default function About() {
  return (
    <section id="about" tabIndex={-1} className="section about">
      <Reveal lines={['Web, server', 'and the app', 'in your pocket.']} className="display about-title" />
      <p className="about-lead">{biography.lead}</p>
      <div className="about-side">
        {profile.photo && <img className="about-photo" src={profile.photo} alt={`Portrait of ${profile.name}`} loading="lazy" />}
        <p>{biography.body}</p>
        <MagneticButton as="a" variant="solid" href={profile.resume} download={profile.resumeFileName}>Download Resume <Download size={16} /></MagneticButton>
      </div>

      <div className="about-block about-education">
        <h3>Education</h3>
        <dl>{education.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </div>

      <div className="about-block about-experience">
        <h3>Experience</h3>
        <ol>
          {experience.map((job) => (
            <li key={job.org}>
              <p className="mono">{job.when}</p>
              <h4>{job.title}, {job.org}</h4>
              <p>{job.text}</p>
            </li>
          ))}
        </ol>
        <dl>{extras.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </div>
    </section>
  );
}
