import { useEffect, useState } from 'react';
import { ArrowDown, Download } from 'lucide-react';
import CharacterArt from '@/components/common/CharacterArt';
import MagneticButton from '@/components/common/MagneticButton';
import { profile } from '@/data/profile';
import { scrollToSection } from '@/utils/scroll';

function Typer({ words, still }) {
  const [text, setText] = useState(still ? words[0] : '');
  useEffect(() => {
    if (still) return undefined;
    let w = 0, i = 0, del = false, t;
    const tick = () => {
      const word = words[w];
      i += del ? -1 : 1;
      setText(word.slice(0, i));
      let wait = del ? 35 : 85;
      if (!del && i === word.length) { del = true; wait = 1500; }
      else if (del && i === 0) { del = false; w = (w + 1) % words.length; wait = 350; }
      t = setTimeout(tick, wait);
    };
    t = setTimeout(tick, 900);
    return () => clearTimeout(t);
  }, [words, still]);
  return <p className="intro-roles" aria-label={words.join(', ')}><span aria-hidden="true">{text}<i className="caret" /></span></p>;
}

export default function Intro({ revealed, reducedMotion }) {
  return (
    <section id="home" tabIndex={-1} className={`intro ${revealed ? 'is-revealed' : ''}`} aria-labelledby="intro-title">
      <div className="intro-art">
        <CharacterArt
          src={profile.photo}
          started={revealed}
          reducedMotion={reducedMotion}
          label={profile.photo ? `Portrait of ${profile.name} made of sand` : 'The initials PR drawn in numbers and letters'}
        />
      </div>
      <div className="intro-copy">
        <h1 id="intro-title" className="intro-name" aria-label={profile.name}>
          {[profile.firstLine, profile.secondLine].map((line, i) => (
            <span className="intro-line" key={line} aria-hidden="true"><span style={{ transitionDelay: `${150 + i * 110}ms` }}>{line}</span></span>
          ))}
        </h1>
        <Typer words={profile.roles} still={reducedMotion} />
        <p className="intro-tagline">{profile.tagline}</p>
        <div className="intro-actions">
          <MagneticButton variant="solid" onClick={() => scrollToSection('work')}>Explore Work <ArrowDown size={16} /></MagneticButton>
          <MagneticButton as="a" href={profile.resume} download={profile.resumeFileName}>Download Resume <Download size={16} /></MagneticButton>
          <MagneticButton onClick={() => scrollToSection('contact')}>Get in Touch</MagneticButton>
        </div>
      </div>
    </section>
  );
}
