import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import {
  HashRouter,
  Routes,
  Route,
  Link,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import {
  Menu,
  X,
  ArrowUpRight,
  Code2,
  Layers,
  Smartphone,
  Globe,
  Cloud,
  Palette,
  ShoppingBag,
  Workflow,
  Plug,
  Wrench,
  Briefcase,
  Plus,
  ArrowLeft,
  Instagram,
  Facebook,
  MessageCircle,
  Phone,
  Mail,
  Check,
} from 'lucide-react';
import {
  founders,
  team,
  services,
  projects,
  phones,
  emails,
  socials,
  slug,
  roleInfo,
  serviceInfo,
} from './content';
import './style.css';

const pages = [
  ['Home', '/'],
  ['About', '/about'],
  ['Services', '/services'],
  ['Team', '/team'],
  ['Projects', '/projects'],
  ['Contact', '/contact'],
];

const icons = [
  Globe,
  Smartphone,
  Code2,
  Palette,
  ShoppingBag,
  Workflow,
  Plug,
  Cloud,
  Wrench,
  Briefcase,
];

const base = import.meta.env.BASE_URL;

function Nav({ pathname, go }) {
  let [open, set] = useState(false);

  return (
    <header>
      <Link
        className="brand"
        to="/"
        onClick={(e) => {
          e.preventDefault();
          go('/');
          set(false);
        }}
      >
        NAVDIA
      </Link>
      <button
        className="menu"
        aria-label="Toggle navigation"
        onClick={() => set(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? 'open' : ''}>
        {pages.map(([n, p]) => (
          <Link
            key={p}
            className={pathname === p ? 'active' : ''}
            to={p}
            onClick={(e) => {
              e.preventDefault();
              go(p);
              set(false);
            }}
          >
            {n}
          </Link>
        ))}
      </nav>
    </header>
  );
}

function Heading({ k, title, sub }) {
  return (
    <div className="heading">
      <h1>{title}</h1>
      {sub && <p>{sub}</p>}
    </div>
  );
}

function Home() {
  return (
    <section className="hero">
      <div className="orb" />
      <div className="hero-content">
        <small>SOFTWARE & DIGITAL STUDIO</small>
        <motion.h1
          initial={{ opacity: 0, scale: 0.86, filter: 'blur(14px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.4 }}
        >
          NAVDIA
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
        >
          Technologies
        </motion.p>
      </div>
    </section>
  );
}

function Person({ p }) {
  return (
    <Link
      className="person"
      to={'/people/' + slug(p.name)}
      aria-label={'View details of ' + p.name}
    >
      <img src={base + p.image} alt={p.name} loading="lazy" />
      <div>
        <h2>{p.name}</h2>
        <p>{p.role}</p>
        <span>
          View details <ArrowUpRight size={15} />
        </span>
      </div>
    </Link>
  );
}

function About() {
  return (
    <>
      <Heading
        title="About NAVDIA"
        sub="From independent development to a vision for a software company."
      />
      <div className="people founders">
        {founders.map((f) => (
          <Person key={f.name} p={f} />
        ))}
      </div>
      <article className="story">
        <h2>Our journey</h2>
        <p>
          Begin as an individual freelancer by developing technical skills and working on real-world projects. 
          Build websites, business applications, dashboards and automation solutions for clients. Gain practical experience, establish a portfolio,
           understand client requirements and generate a reliable income. Gradually expand beyond individual freelancing into providing 
           professional technology solutions to businesses. Identify operational problems in industries such as mining, manufacturing, logistics and retail. 
           Build a network of developers and specialists, establish recurring clients and develop professional project delivery processes.
        </p>
        <h2>Our direction</h2>
        <p>
         Gradually develop the technical expertise, financial capacity and project experience required to compete for government and public-sector contracts. 
         Explore government procurement platforms, tender opportunities and partnerships with established technology companies. Build a reputation through successful institutional projects.
        In the long term, expand NAVDIA internationally by establishing specialised divisions for enterprise technology, AI, consulting, cloud infrastructure and proprietary software products. Develop international partnerships, research capabilities and professional management teams.
        </p>
      </article>
    </>
  );
}

function Services() {
  const [open, setOpen] = useState(null);

  return (
    <>
      <Heading
        title="Our services"
        sub="Select a card to see what is included."
      />
      <div className="cards services">
        {services.map((s, i) => {
          const I = icons[i],
            on = open === i,
            [text, list] = serviceInfo[i];

          return (
            <motion.article
              layout
              key={s}
              className={on ? 'on' : ''}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
            >
              <button aria-expanded={on} onClick={() => setOpen(on ? null : i)}>
                <motion.i animate={{ rotate: on ? 360 : 0, scale: on ? 1.12 : 1 }}>
                  <I />
                </motion.i>
                <h2>{s}</h2>
                <motion.b animate={{ rotate: on ? 45 : 0 }}>
                  <Plus size={20} />
                </motion.b>
              </button>
              <p>{text}</p>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.ul
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                  >
                    {list.map((x, j) => (
                      <motion.li
                        key={x}
                        initial={{ x: -16, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.1 + j * 0.09 }}
                      >
                        <Check size={16} />
                        {x}
                      </motion.li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </motion.article>
          );
        })}
      </div>
    </>
  );
}

function Team() {
  return (
    <>
      <Heading
        title="Our team"
        sub="Select a person to read more about their role."
      />
      <div className="people">
        {team.map((t) => (
          <Person key={t.name} p={t} />
        ))}
      </div>
    </>
  );
}

function Projects() {
  return (
    <>
      <Heading
        title="Project studio"
        sub="Three original demonstration concepts. These are not client engagements."
      />
      <div className="cards">
        {projects.map((p, i) => (
          <article key={p.name}>
            <div className="project-art" style={{ '--glow': p.color }}>
              <Layers size={46} />
              <span>0{i + 1} / CONCEPT</span>
            </div>
            <small>{p.type}</small>
            <h2>{p.name}</h2>
            <p>{p.desc}</p>
          </article>
        ))}
      </div>
    </>
  );
}

function Contact() {
  const [status, setStatus] = useState('');

  function submit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const to = emails.find((x) => !x.startsWith('your'));
    if (!to) {
      setStatus(
        'Please configure a real email in src/content.js before accepting enquiries.'
      );
      return;
    }
    const subject = encodeURIComponent('Project enquiry: ' + f.get('name'));
    const body = encodeURIComponent(
      `Name: ${f.get('name')}\nEmail: ${f.get('email')}\nPhone: ${f.get('phone')}\n\n${f.get('message')}`
    );
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    setStatus(
      'Your email app should open with the enquiry. Please send it there.'
    );
  }

  const links = [
    ['Instagram', socials.instagram, Instagram, '#e1568f'],
    ['WhatsApp', socials.whatsapp, MessageCircle, '#35d07f'],
    ['Facebook', socials.facebook, Facebook, '#5b95ff'],
  ];

  return (
    <>
      <Heading
        title="Let's build together"
        sub="Tell us about your website, app or software project."
      />
      <div className="contact">
        <aside>
          <h2>Follow and message us</h2>
          <div className="socials">
            {links.map(([n, u, I, color]) => (
              <a
                key={n}
                style={{ '--c': color }}
                href={u || undefined}
                target="_blank"
                rel="noreferrer"
                aria-disabled={!u}
              >
                <I />
                <span>
                  {n}
                  <small>{u ? 'Open ' + n : 'Link coming soon'}</small>
                </span>
              </a>
            ))}
          </div>
          <h2>
            <Phone size={18} /> Call us
          </h2>
          {phones.map((p, i) => (
            <p key={i}>{p.includes('X') ? p : <a href={'tel:' + p}>{p}</a>}</p>
          ))}
          <h2>
            <Mail size={18} /> Email us
          </h2>
          {emails.map((e, i) => (
            <p key={i}>
              {e.startsWith('your') ? e : <a href={'mailto:' + e}>{e}</a>}
            </p>
          ))}
        </aside>
        <form className="enquiry" onSubmit={submit}>
          <h2>Start a project</h2>
          <label>
            Name
            <input name="name" required />
          </label>
          <label>
            Email
            <input name="email" type="email" required />
          </label>
          <label>
            Phone (optional)
            <input name="phone" type="tel" />
          </label>
          <label>
            Project details
            <textarea name="message" rows="5" required />
          </label>
          <button type="submit">Prepare enquiry email</button>
          {status && <p role="status">{status}</p>}
        </form>
      </div>
    </>
  );
}

function Profile({ id }) {
  const p = [...team, ...founders].find((x) => slug(x.name) === id);

  if (!p)
    return (
      <section className="page">
        <Heading title="Profile not found" />
        <Link to="/team">Back to the team</Link>
      </section>
    );

  const roles = [
      ...new Set(
        [...founders, ...team]
          .filter((x) => x.name === p.name)
          .map((x) => x.role)
      ),
    ],
    info = roleInfo[roles[0]];

  return (
    <section className="page">
      <Link className="back" to="/team">
        <ArrowLeft size={18} /> Back to the team
      </Link>
      <motion.div
        key={id}
        className="profile"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <img src={base + p.image} alt={p.name} />
        <div>
          <h1>{p.name}</h1>
          <p className="roles">{roles.join(', ')}</p>
          <p>{info.about}</p>
          <h2>Areas of work</h2>
          <ul>
            {info.skills.map((s) => (
              <li key={s}>
                <Check size={16} />
                {s}
              </li>
            ))}
          </ul>
          <Link className="cta" to="/contact">
            Start a project
          </Link>
        </div>
      </motion.div>
    </section>
  );
}

function Footer({ go }) {
  return (
    <footer>
      <div>
        <strong>NAVDIA Technologies</strong>
        <p>
          Thank you for visiting. We wish you a great day and look forward to
          building something good together.
        </p>
      </div>
      <nav aria-label="Footer">
        {pages.map(([n, p]) => (
          <a
            key={p}
            href={'#' + p}
            onClick={(e) => {
              e.preventDefault();
              go(p);
            }}
          >
            {n}
          </a>
        ))}
      </nav>
      <small>
        © {new Date().getFullYear()} NAVDIA Technologies. All rights reserved.
      </small>
    </footer>
  );
}

function App() {
  const { pathname } = useLocation(),
    navigate = useNavigate();
  const [active, setActive] = useState('/');
  const person = pathname.startsWith('/people/') ? pathname.slice(8) : null;
  const sectionId = (p) => (p === '/' ? 'home' : p.slice(1));
  const scroll = (p) =>
    document
      .getElementById(sectionId(p))
      ?.scrollIntoView({ behavior: 'smooth' });
  const go = (p) => (p === pathname ? scroll(p) : navigate(p));

  useEffect(() => {
    if (person) window.scrollTo({ top: 0, behavior: 'instant' });
    else requestAnimationFrame(() => scroll(pathname));
  }, [pathname]);

  useEffect(() => {
    if (person) return;
    const update = () => {
      let current = '/';
      for (const [, p] of pages) {
        const el = document.getElementById(sectionId(p));
        if (el && el.getBoundingClientRect().top <= 120) current = p;
      }
      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 3
      )
        current = '/contact';
      setActive(current);
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, [person]);

  return (
    <MotionConfig reducedMotion="user">
      <Nav pathname={person ? '/team' : active} go={go} />
      <main>
        {person ? (
          <Profile id={person} />
        ) : (
          <>
            <div id="home">
              <Home />
            </div>
            {[
              ['about', About],
              ['services', Services],
              ['team', Team],
              ['projects', Projects],
              ['contact', Contact],
            ].map(([id, C]) => (
              <section key={id} id={id} className="page">
                <C />
              </section>
            ))}
          </>
        )}
      </main>
      <Footer go={go} />
    </MotionConfig>
  );
}

createRoot(document.getElementById('root')).render(
  <HashRouter>
    <App />
  </HashRouter>
);