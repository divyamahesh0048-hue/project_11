import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Award, BriefcaseBusiness, Check, Code2, Database, Download, GraduationCap, Mail, Menu, Moon, Sun, X, BrainCircuit, Users, Clock3, Lightbulb, MessageCircle, Layers3, Sparkles, Send, SkipForward, RotateCcw } from 'lucide-react';

const profile = {
  email: 'divyamahesh0048@gmail.com',
  linkedin: 'https://www.linkedin.com/in/divya/',
  github: '',
};
const assetPath = path => `${import.meta.env.BASE_URL}${path}`;
const skills = ['Python', 'C', 'C++', 'Java', 'Artificial Intelligence', 'Machine Learning', 'MySQL', 'Data Structures', 'DBMS', 'Pandas', 'Google Colab', 'VS Code', 'HTML', 'CSS', 'JavaScript', 'Scikit-learn', 'TF-IDF', 'Cosine Similarity', 'React.js', 'Vite', 'Tailwind CSS', 'Framer Motion'];
const projects = [
  { n: '01', name: 'Transportation Network Optimization', kind: 'Data & Optimization', about: 'Explores route optimization, congestion reduction, and transport data organization to support more efficient travel.', topics: ['Route optimization', 'Congestion reduction', 'Transport data'], stack: ['Python', 'DBMS'], icon: 'route' },
  { n: '02', name: 'Banking Application', kind: 'Full Stack Development', about: 'A banking application for common account tasks, supported by a responsive web interface and MySQL data storage.', topics: ['Account creation', 'Deposit & withdrawal', 'Balance enquiry'], stack: ['Python', 'HTML', 'CSS', 'JavaScript', 'MySQL'], icon: 'bank' },
  { n: '03', name: 'Resume AI Chatbot', kind: 'Applied Machine Learning', about: 'A resume question-answering prototype that retrieves relevant profile details using TF-IDF and cosine similarity.', topics: ['Resume Q&A', 'TF-IDF retrieval', 'Similarity ranking'], stack: ['Python', 'Scikit-learn', 'TF-IDF', 'Cosine Similarity'], icon: 'chat' },
];
const certifications = ['Python Programming Internship', "AI/ML Beginner's Guide Webinar", 'UI/UX Design Workshop', 'Full Stack Development Webinar — FutureKey IT'];
const softSkills = [
  { name: 'Communication', Icon: MessageCircle }, { name: 'Teamwork', Icon: Users }, { name: 'Leadership', Icon: Lightbulb }, { name: 'Time Management', Icon: Clock3 }, { name: 'Problem Solving', Icon: BrainCircuit },
];
const rise = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: .55, ease: 'easeOut' } } };

function IconLink({ href, label, children }) {
  return href
    ? <a className="icon-link" href={href} aria-label={label} target="_blank" rel="noreferrer">{children}</a>
    : <button className="icon-link unavailable" type="button" aria-label={`${label} link not provided`} title={`${label} link not provided`}>{children}</button>;
}

function Header({ dark, setDark, onReplay }) {
  const [menu, setMenu] = useState(false);
  const links = [['About', '#about'], ['Education', '#education'], ['Skills', '#skills'], ['Projects', '#projects'], ['Experience', '#experience'], ['Contact', '#contact']];
  return <header className="header">
    <a href="#home" className="wordmark">DB<span>.</span></a>
    <nav className={menu ? 'nav open' : 'nav'}>{links.map(([label, href]) => <a key={label} href={href} onClick={() => setMenu(false)}>{label}</a>)}</nav>
    <div className="header-actions">
      <button className="theme-toggle" onClick={() => setDark(!dark)} aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`}>{dark ? <Sun size={17}/> : <Moon size={17}/>}</button>
      <button className="replay-toggle" onClick={onReplay} aria-label="Replay introduction"><RotateCcw size={14}/><span>Intro</span></button>
      <a className="nav-contact" href="#contact">Let’s talk <ArrowUpRight size={15}/></a>
      <button className="menu-toggle" onClick={() => setMenu(!menu)} aria-label="Toggle navigation">{menu ? <X/> : <Menu/>}</button>
    </div>
  </header>;
}

const introRoles = ['Python Developer', 'AI/ML Enthusiast', 'Creative Web Developer'];
const introParticles = Array.from({ length: 24 }, (_, index) => ({
  left: `${(index * 37 + 11) % 100}%`,
  top: `${(index * 61 + 7) % 100}%`,
  delay: (index % 8) * -0.7,
  size: 2 + (index % 4),
}));

function CinematicIntro({ onExplore, onSkip }) {
  const reducedMotion = useReducedMotion();
  const [showExplore, setShowExplore] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedRole, setTypedRole] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setShowExplore(true), reducedMotion ? 700 : 5600);
    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  useEffect(() => {
    let currentRole = 0;
    let letter = 0;
    let deleting = false;
    let timer;
    const tick = () => {
      const role = introRoles[currentRole];
      if (!deleting) {
        letter += 1;
        setTypedRole(role.slice(0, letter));
        if (letter >= role.length) { deleting = true; timer = window.setTimeout(tick, 850); return; }
      } else {
        letter -= 1;
        setTypedRole(role.slice(0, letter));
        if (letter <= 0) { deleting = false; currentRole = (currentRole + 1) % introRoles.length; }
      }
      timer = window.setTimeout(tick, deleting ? 28 : 58);
    };
    timer = window.setTimeout(tick, 1900);
    return () => window.clearTimeout(timer);
  }, []);

  return <motion.section className="cinematic-intro" role="dialog" aria-modal="true" aria-label="Divya Bharathi portfolio introduction" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.035, filter: 'blur(8px)' }} transition={{ duration: reducedMotion ? .12 : .72, ease: 'easeInOut' }}>
    <div className="intro-gradient"/><div className="intro-grain"/>
    <div className="intro-lights" aria-hidden="true">{introParticles.map((particle, index) => <i key={index} className={`intro-particle particle-${index % 4}`} style={{ left: particle.left, top: particle.top, animationDelay: `${particle.delay}s`, width: particle.size, height: particle.size }}/>)}</div>
    <button className="intro-skip" onClick={onSkip}>Skip intro <SkipForward size={15}/></button>
    <div className="intro-content">
      <motion.div className="intro-photo-halo" initial={{ scale: .7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: reducedMotion ? .12 : 1.5, ease: [.2, .8, .2, 1] }}>
        <div className="intro-photo-ring">
          <motion.img src={assetPath('profile-photo.jpg')} alt="Divya Bharathi" className="intro-photo" initial={{ clipPath: 'circle(0% at 50% 50%)', filter: 'blur(14px)', scale: .84 }} animate={{ clipPath: 'circle(72% at 50% 50%)', filter: 'blur(0px)', scale: 1 }} transition={{ duration: reducedMotion ? .12 : 2.1, delay: reducedMotion ? 0 : .35, ease: [.22, 1, .36, 1] }}/>
        </div>
      </motion.div>
      <div className="intro-copy">
        <motion.p className="intro-kicker" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reducedMotion ? 0 : 1.3 }}>PORTFOLIO · 2026</motion.p>
        <h1 className="intro-name" aria-label="Divya Bharathi">{'DIVYA BHARATHI'.split('').map((letter, index) => <motion.span aria-hidden="true" key={`${letter}-${index}`} initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ delay: reducedMotion ? 0 : 1.65 + index * .065, duration: reducedMotion ? .12 : .55, ease: [.22, 1, .36, 1] }}>{letter === ' ' ? '\u00a0' : letter}</motion.span>)}</h1>
        <motion.p className="intro-degree" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reducedMotion ? 0 : 2.9, duration: .65 }}>Computer &amp; Communication Engineering Student</motion.p>
        <motion.div className="intro-typed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: reducedMotion ? 0 : 3.25 }}><span>{typedRole}</span><i/></motion.div>
        <AnimatePresence>{showExplore && <motion.button className="intro-explore" onClick={onExplore} initial={{ opacity: 0, y: 14, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: .5, ease: 'easeOut' }}>Explore my portfolio <ArrowRight size={17}/></motion.button>}</AnimatePresence>
      </div>
    </div>
    <motion.div className="intro-bottom" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: reducedMotion ? 0 : 3.5 }}>SCROLL LESS · EXPLORE MORE <span/></motion.div>
  </motion.section>;
}

function SectionHeading({ eyebrow, title, text }) {
  return <motion.div className="section-heading" variants={rise} initial="hidden" whileInView="show" viewport={{ once: true, amount: .25 }}>
    <span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}
  </motion.div>;
}

function ProjectIcon({ type }) {
  const Icon = type === 'route' ? Layers3 : type === 'bank' ? Database : MessageCircle;
  const number = type === 'route' ? '01' : type === 'bank' ? '02' : '03';
  return <div className="project-art"><span className="art-index">PROJECT / {number}</span><div className="art-icon"><Icon size={43} strokeWidth={1.35}/></div><span className="art-orbit orbit-one"/><span className="art-orbit orbit-two"/></div>;
}

export default function App() {
  const [introVisible, setIntroVisible] = useState(true);
  const [introInstance, setIntroInstance] = useState(0);
  const [dark, setDark] = useState(() => localStorage.getItem('db-theme') === 'dark');
  const [roleIndex, setRoleIndex] = useState(0);
  const [typed, setTyped] = useState('');
  const [notice, setNotice] = useState('');
  const [photoMissing, setPhotoMissing] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const roles = ['Python Developer', 'AI/ML Enthusiast', 'Web Developer'];

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    localStorage.setItem('db-theme', dark ? 'dark' : 'light');
  }, [dark]);
  useEffect(() => {
    const role = roles[roleIndex]; let i = 0; let deleting = false; let timer;
    const tick = () => {
      if (!deleting) { i++; setTyped(role.slice(0, i)); if (i >= role.length) { deleting = true; timer = setTimeout(tick, 1500); return; } }
      else { i--; setTyped(role.slice(0, i)); if (i <= 0) { setRoleIndex(v => (v + 1) % roles.length); return; } }
      timer = setTimeout(tick, deleting ? 45 : 85);
    };
    timer = setTimeout(tick, 450); return () => clearTimeout(timer);
  }, [roleIndex]);
  useEffect(() => { if (!notice) return; const id = setTimeout(() => setNotice(''), 3800); return () => clearTimeout(id); }, [notice]);

  const missing = thing => setNotice(`${thing} has not been added yet. Add the URL to connect this action.`);
  const replayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIntroInstance(instance => instance + 1);
    setIntroVisible(true);
  };
  const setField = e => setForm(previous => ({ ...previous, [e.target.name]: e.target.value }));
  const submit = e => {
    e.preventDefault();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
    if (form.name.trim().length < 2) return setNotice('Please enter your name (at least 2 characters).');
    if (!emailOk) return setNotice('Please enter a valid email address.');
    if (form.subject.trim().length < 3) return setNotice('Please add a subject (at least 3 characters).');
    if (form.message.trim().length < 10) return setNotice('Please write a message with at least 10 characters.');
    const body = `From: ${form.name.trim()} (${form.email.trim()})\n\n${form.message.trim()}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(form.subject.trim())}&body=${encodeURIComponent(body)}`;
    setNotice('Your email app is opening with the message ready to send.');
  };

  return <div className="app-shell">
    <AnimatePresence mode="wait" initial={false}>
      {introVisible ? <CinematicIntro key={`intro-${introInstance}`} onExplore={() => setIntroVisible(false)} onSkip={() => setIntroVisible(false)}/> : <motion.div className="portfolio-home" key="portfolio-home" initial={{ opacity: 0, scale: .985 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8, ease: 'easeOut' }}>
    <Header dark={dark} setDark={setDark} onReplay={replayIntro}/>
    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <motion.div className="availability" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.6}}><span className="pulse-dot"/> Open to internship opportunities</motion.div>
          <motion.p className="hero-kicker" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.2}}>COMPUTER & COMMUNICATION ENGINEERING</motion.p>
          <motion.h1 initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{delay:.15,duration:.7}}>Hi, I’m<br/><span className="name-highlight">Divya Bharathi.</span></motion.h1>
          <p className="hero-intro">A Computer and Communication Engineering student passionate about turning ideas into useful software through code, data, and intelligent systems.</p>
          <div className="role-line"><span className="role-label">CURRENTLY EXPLORING</span><span className="typing">{typed}<i/></span></div>
          <div className="hero-buttons"><a className="button button-primary" href={assetPath('Divya-Bharathi-Resume.pdf')} download><Download size={17}/> Download resume</a><a className="button button-outline" href="#contact">Contact me <ArrowDownRight size={17}/></a></div>
          <div className="hero-social"><span>FIND ME ON</span><IconLink href={profile.linkedin} label="LinkedIn"><span className="linkedin-mark">in</span></IconLink><IconLink href={profile.github} label="GitHub"><Code2 size={17}/></IconLink></div>
        </div>
        <motion.div className="hero-visual" initial={{opacity:0,scale:.94}} animate={{opacity:1,scale:1}} transition={{duration:.8,delay:.18}}>
          <div className="visual-grid"/><div className="portrait-frame">{photoMissing ? <div className="portrait-placeholder"><span>DB</span><small>ADD PROFILE PHOTO</small></div> : <img className="profile-photo" src={assetPath('profile-photo.jpg')} alt="Divya Bharathi" onError={() => setPhotoMissing(true)}/>}<div className="portrait-caption"><span className="caption-line"/> DIVYA BHARATHI</div></div>
          <div className="floating-note note-top"><span className="note-icon"><Code2 size={18}/></span><span><b>Curious by nature</b><small>Building every day</small></span></div>
          <div className="floating-note note-bottom"><span className="note-icon lavender"><Sparkles size={18}/></span><span><b>Engineering student</b><small>2024 — 2028</small></span></div>
          <span className="visual-spark spark-a">✳</span><span className="visual-spark spark-b">✳</span>
        </motion.div>
        <a href="#about" className="scroll-cue"><span/> SCROLL TO EXPLORE</a>
      </section>

      <section className="about section-wrap section-pad" id="about"><SectionHeading eyebrow="A little about me" title={<>Curiosity meets <em>engineering.</em></>} text="I enjoy learning how technology works, then using that knowledge to make practical things."/><div className="about-grid">
        <motion.div className="about-copy" variants={rise} initial="hidden" whileInView="show" viewport={{once:true}}><p>I’m pursuing a <strong>B.E. in Computer and Communication Engineering</strong> at Kathir College of Engineering. My interests span Python development, artificial intelligence, machine learning, and full-stack software.</p><p>From exploring transportation networks to building a resume assistant, I like projects that connect technical learning with real problems. I’m currently growing my foundation through coursework, hands-on practice, and collaborative experiences.</p><a className="text-link" href="#projects">Explore selected projects <ArrowRight size={16}/></a></motion.div>
        <motion.div className="focus-card" variants={rise} initial="hidden" whileInView="show" viewport={{once:true}}><span className="focus-mark"><BrainCircuit size={24}/></span><span className="eyebrow">MY FOCUS</span><h3>Learning by<br/>building.</h3><p>Software · AI/ML · Data</p><div className="focus-lines">{Array.from({length:12},(_,i)=><i key={i}/>)}</div></motion.div>
      </div></section>

      <section className="education section-wrap section-pad" id="education"><SectionHeading eyebrow="Academic journey" title={<>Grounded in <em>learning.</em></>}/><div className="timeline"><motion.div className="timeline-item" variants={rise} initial="hidden" whileInView="show" viewport={{once:true}}><span className="timeline-dot"/><div className="timeline-date">2024 — 2028 <span>EXPECTED</span></div><div className="timeline-content"><div className="timeline-icon"><GraduationCap size={21}/></div><div><h3>Bachelor of Engineering</h3><p>Computer and Communication Engineering</p><span>Kathir College of Engineering · Coimbatore</span></div></div></motion.div></div></section>

      <section className="skills section-wrap section-pad" id="skills"><SectionHeading eyebrow="Technical toolkit" title={<>Tools I work <em>with.</em></>} text="A growing toolkit across programming, intelligent systems, data, and development."/><div className="skill-grid">{skills.map((skill,i)=><motion.div className="skill-card" key={skill} initial={{opacity:0,y:14}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:(i%6)*.05}}><span className="skill-number">{String(i+1).padStart(2,'0')}</span><span className="skill-name">{skill}</span><ArrowUpRight className="skill-arrow" size={15}/></motion.div>)}</div></section>

      <section className="projects section-wrap section-pad" id="projects"><SectionHeading eyebrow="Selected work" title={<>Ideas into <em>projects.</em></>} text="A few ways I’ve been exploring software, data, and practical problem solving."/><div className="project-grid">{projects.map((project,i)=><motion.article className="project-card" key={project.n} initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.1}}><ProjectIcon type={project.icon}/><div className="project-body"><div className="project-meta"><span>{project.kind}</span><span>{project.n}</span></div><h3>{project.name}</h3><p>{project.about}</p><div className="project-focus">{project.topics.map(topic=><span key={topic}>{topic}</span>)}</div><div className="project-stack">{project.stack.map(tag=><span key={tag}>{tag}</span>)}</div><button className="project-link" onClick={() => missing(`${project.name} GitHub repository`)}>View on GitHub <ArrowUpRight size={15}/></button></div></motion.article>)}</div></section>

      <section className="experience section-wrap section-pad" id="experience"><SectionHeading eyebrow="Experience & recognition" title={<>Growing through <em>experience.</em></>}/><div className="experience-grid">
        <motion.article className="experience-card" variants={rise} initial="hidden" whileInView="show" viewport={{once:true}}><div className="exp-icon"><BriefcaseBusiness size={21}/></div><div className="exp-top"><span>INTERNSHIP EXPERIENCE</span><span className="exp-badge">AI / ML</span></div><h3>Smart Yugam</h3><p className="exp-subtitle">Building Business-Focused AI Solutions</p><p className="exp-description">Exploring Generative AI and LLM applications for business-focused solutions.</p><div className="project-stack"><span>Generative AI</span><span>LLM Apps</span></div></motion.article>
        <motion.article className="experience-card cert-card" variants={rise} initial="hidden" whileInView="show" viewport={{once:true}}><div className="exp-icon"><Award size={21}/></div><div className="exp-top"><span>LEARNING MILESTONES</span><span className="exp-badge">CERTIFICATIONS</span></div><div className="cert-list">{certifications.map((cert,i)=><div className="cert-item" key={cert}><span className="cert-count">0{i+1}</span><span>{cert}</span><ArrowUpRight size={15}/></div>)}</div></motion.article>
      </div></section>

      <section className="soft-skills section-wrap section-pad"><SectionHeading eyebrow="Beyond the code" title={<>How I work with <em>people.</em></>}/><div className="soft-grid">{softSkills.map(({name,Icon})=><div className="soft-item" key={name}><Icon size={18}/><span>{name}</span></div>)}</div></section>

      <section className="contact section-wrap section-pad" id="contact"><div className="contact-grid">
        <motion.div className="contact-copy" variants={rise} initial="hidden" whileInView="show" viewport={{once:true}}><span className="eyebrow">Have a project in mind?</span><h2>Let’s make something <em>meaningful.</em></h2><p>Open to internship opportunities, project collaborations, and conversations about technology.</p><a className="email-link" href={`mailto:${profile.email}`}><Mail size={17}/>{profile.email}<ArrowUpRight size={15}/></a><div className="contact-social"><a href={profile.linkedin} target="_blank" rel="noreferrer"><span className="linkedin-mark">in</span> LinkedIn <ArrowUpRight size={14}/></a><IconLink href={profile.github} label="GitHub"><Code2 size={17}/></IconLink></div></motion.div>
        <motion.form className="contact-form" onSubmit={submit} variants={rise} initial="hidden" whileInView="show" viewport={{once:true}} noValidate><div className="form-row"><label>Your name<input name="name" required minLength="2" value={form.name} onChange={setField} placeholder="Jane Smith" autoComplete="name"/></label><label>Email address<input name="email" required type="email" value={form.email} onChange={setField} placeholder="jane@example.com" autoComplete="email"/></label></div><label>Subject<input name="subject" required minLength="3" value={form.subject} onChange={setField} placeholder="What would you like to discuss?"/></label><label>Message<textarea name="message" required minLength="10" rows="4" value={form.message} onChange={setField} placeholder="Tell me a little about it..."/></label><button className="button button-primary send-button" type="submit">Send message <Send size={16}/></button><span className="form-note">Your email app will open with the message ready to send.</span></motion.form>
      </div></section>
    </main>
    <footer className="footer"><a href="#home" className="wordmark">DB<span>.</span></a><span>Designed & built by Divya Bharathi</span><span>© {new Date().getFullYear()} · Made with care</span><div className="footer-social"><IconLink href={profile.linkedin} label="LinkedIn"><span className="linkedin-mark">in</span></IconLink><IconLink href={profile.github} label="GitHub"><Code2 size={16}/></IconLink></div></footer>
    <AnimatePresence>{notice && <motion.div className="toast" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:8}}><span><Check size={16}/></span>{notice}<button onClick={()=>setNotice('')} aria-label="Dismiss"><X size={15}/></button></motion.div>}</AnimatePresence>
      </motion.div>}
    </AnimatePresence>
  </div>;
}
