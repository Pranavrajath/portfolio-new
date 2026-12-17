import { useState } from 'react';
import { ArrowUp, Check, Copy, Download, Send } from 'lucide-react';
import Reveal from '@/animations/Reveal';
import BrandIcon from '@/components/common/BrandIcons';
import MagneticButton from '@/components/common/MagneticButton';
import { contactForm, profile, socials } from '@/data/profile';
import { scrollToSection } from '@/utils/scroll';

function Envelope({ open }) {
  const tilt = (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 30}deg`);
    e.currentTarget.style.setProperty('--rx', `${((e.clientY - r.top) / r.height - 0.5) * -24}deg`);
  };
  return (
    <a className={`envelope ${open ? 'is-open' : ''}`} href={`mailto:${profile.email}`} onPointerMove={tilt} aria-label={`Write an email to ${profile.email}`}>
      <span className="envelope-body">
        <span className="envelope-back" />
        <span className="envelope-letter"><b>Hello, Pranav.</b><i /><i /><i /></span>
        <span className="envelope-front" />
        <span className="envelope-flap" />
      </span>
    </a>
  );
}

function ContactForm({ onSent }) {
  const [state, setState] = useState({ status: 'idle', message: '' });

  const submit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    data.append('access_key', contactForm.accessKey);
    data.append('subject', 'New message from pranavrajath.me');
    setState({ status: 'sending', message: '' });
    try {
      const response = await fetch(contactForm.endpoint, { method: 'POST', body: data });
      const json = await response.json();
      if (!response.ok || !json.success) throw new Error(json.message || `Request failed (${response.status})`);
      form.reset();
      setState({ status: 'sent', message: 'Message sent. I’ll reply by email.' });
      onSent();
    } catch (error) {
      setState({ status: 'error', message: `Your message was not sent (${error.message}). Email ${profile.email} instead.` });
    }
  };

  return (
    <form className="contact-form" onSubmit={submit}>
      <label className="field">Your name<input name="name" autoComplete="name" required /></label>
      <label className="field">Your email<input name="email" type="email" autoComplete="email" required /></label>
      <label className="field">Message<textarea name="message" rows={4} required /></label>
      <input type="checkbox" name="botcheck" className="honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button type="submit" className="btn btn-solid" disabled={state.status === 'sending'}>
        {state.status === 'sending' ? 'Sending…' : 'Send message'} <Send size={16} />
      </button>
      <p className={`form-status is-${state.status}`} role="status">{state.message}</p>
    </form>
  );
}

export default function Contact() {
  const [copy, setCopy] = useState('idle');
  const [sent, setSent] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopy('done');
    } catch {
      setCopy('failed');
    }
    setTimeout(() => setCopy('idle'), 2200);
  };

  return (
    <section id="contact" tabIndex={-1} className="section contact">
      <div className="contact-head">
        <Reveal lines={['LET’S BUILD', 'SOMETHING.']} className="contact-title" />
        <Envelope open={copy === 'done' || sent} />
      </div>

      <div className="contact-grid">
        <div className="contact-details">
          <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a>
          <div className="toy-row">
            <MagneticButton onClick={copyEmail}>
              {copy === 'done' ? <><Check size={16} /> Copied</> : copy === 'failed' ? 'Copy failed, select the address' : <><Copy size={16} /> Copy email</>}
            </MagneticButton>
            <MagneticButton as="a" href={profile.resume} download={profile.resumeFileName}>Download Resume <Download size={16} /></MagneticButton>
          </div>
          <p><a className="link" href={profile.phoneHref}>{profile.phone}</a></p>
          <p>{profile.location}</p>
          <ul className="socials">
            {socials.map((s) => (
              <li key={s.id}><a className="link" href={s.href} target="_blank" rel="noreferrer"><BrandIcon id={s.id} /> {s.label}</a></li>
            ))}
          </ul>
        </div>
        <ContactForm onSent={() => setSent(true)} />
      </div>

      <footer className="footer">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <button type="button" className="link" onClick={() => scrollToSection('home')}>Back to top <ArrowUp size={15} /></button>
      </footer>
    </section>
  );
}
