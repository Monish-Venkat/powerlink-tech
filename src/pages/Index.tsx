import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, X, Phone, Mail, MapPin } from 'lucide-react';
import Products from '@/components/sections/Products';
import { PROJECTS } from '@/components/sections/Projects';
import ChatBot from '@/components/ChatBot';
import { ADDRESS, EMAIL, EMAIL_HREF, MAP_URL, PHONE_DISPLAY, PHONE_TEL, whatsappHref } from '@/lib/contact';
import './site-redesign.css';

const links = [{ to: '/', label: 'Home' }, { to: '/services', label: 'Services' }, { to: '/projects', label: 'Projects' }, { to: '/about', label: 'About us' }, { to: '/contact', label: 'Contact' }];

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); window.scrollTo(0, 0); }, [pathname]);
  return <header className="site-header"><div className="site-nav-wrap"><Link to="/" className="site-brand" aria-label="Power Link Technologies home"><span className="site-brand-mark">PLT</span><span>Power Link<br />Technologies</span></Link><nav className="site-nav" aria-label="Main navigation">{links.map(link => <NavLink key={link.to} to={link.to} end={link.to === '/'}>{link.label}</NavLink>)}</nav><Link to="/contact" className="site-header-cta">Get in touch <ArrowRight size={16} /></Link><button className="site-menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>{open ? <X /> : <Menu />}</button></div>{open && <nav className="site-mobile-nav" aria-label="Mobile navigation">{links.map(link => <NavLink key={link.to} to={link.to} end={link.to === '/'}>{link.label}</NavLink>)}</nav>}</header>;
}

function SiteFooter() {
  return <footer className="site-footer"><div className="site-container"><div className="site-footer-grid"><div><Link to="/" className="site-brand"><span className="site-brand-mark">PLT</span><span>Power Link<br />Technologies</span></Link><p>Power backup, solar and security solutions for homes and businesses in Bangalore.</p></div><div><h2>Explore</h2>{links.map(link => <Link key={link.to} to={link.to}>{link.label}</Link>)}</div><div><h2>Get in touch</h2><a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a><a href={EMAIL_HREF}>{EMAIL}</a><p>{ADDRESS}</p></div></div><div className="site-footer-bottom"><span>© {new Date().getFullYear()} Power Link Technologies</span><span>Serving Bangalore since 2008</span></div></div></footer>;
}

function PageIntro({ title, text }: { title: string; text: string }) { return <div className="site-page-intro"><div className="site-container"><h1>{title}</h1><p>{text}</p></div></div>; }

const offerings = [
  { title: 'Solar energy', text: 'Solar panels, inverters and water heaters for homes and businesses.', image: '/prj/solar/s1.jpg' },
  { title: 'Power backup', text: 'UPS systems, inverters and batteries selected for your power needs.', image: '/prj/ups/u1.jpg' },
  { title: 'CCTV security', text: 'Surveillance systems to help you keep an eye on the places that matter.', image: '/prj/ups/u3.jpg' },
];

function Home() { return <><section className="site-hero"><div className="site-hero-image"><span className="site-image-credit">Illustrative image</span></div><div className="site-container site-hero-content"><h1>Power you can<br /><span>depend on.</span></h1><p>Solar, power backup and security solutions for homes and businesses across Bangalore.</p><div className="site-actions"><Link className="site-button" to="/contact">Talk to our team <ArrowRight size={18} /></Link><Link className="site-text-link" to="/services">Explore our services <ArrowRight size={17} /></Link></div></div></section><section className="site-container site-offerings"><div className="site-section-heading"><h2>Practical solutions.<br />Personal service.</h2><p>From choosing the right system to installation and ongoing support, we’re here to help you make a confident decision.</p></div><div className="site-offer-grid">{offerings.map((item, i) => <Link to="/services" className="site-offer" key={item.title}><div className="site-offer-image"><img src={item.image} alt={i === 0 ? 'Solar installation' : i === 1 ? 'Power backup installation' : 'Power Link installation work'} loading="lazy" /></div><div className="site-offer-copy"><h3>{item.title}</h3><ArrowRight size={20} /><p>{item.text}</p></div></Link>)}</div></section><section className="site-trust"><div className="site-container site-trust-inner"><div><h2>Local expertise,<br />built over time.</h2><p>Founded by Venkatesan K in 2008, Power Link Technologies helps Bangalore customers find dependable power and security solutions.</p><Link to="/about" className="site-text-link">Get to know us <ArrowRight size={17} /></Link></div><img src="/prj/solar/s2.jpg" alt="Solar installation by Power Link Technologies" loading="lazy" /></div></section><section className="site-close site-container"><h2>Let’s find the right solution for you.</h2><p>Tell us what you need and we’ll help you plan the next step.</p><Link className="site-button" to="/contact">Contact us <ArrowRight size={18} /></Link></section></>; }

function Services() { return <><PageIntro title="Solutions for the way you work and live." text="Explore power backup, solar and security systems, with support from selection through installation and maintenance." /><section className="site-service-list site-container">{offerings.map((item, i) => <article key={item.title}><img src={item.image} alt={i === 2 ? 'Power Link installation work' : item.title + ' installation'} /><div><h2>{item.title}</h2><p>{item.text}</p><a href={whatsappHref(item.title)} target="_blank" rel="noreferrer" className="site-text-link">Enquire about {item.title.toLowerCase()} <ArrowRight size={17} /></a></div></article>)}<div className="site-service-support"><h2>Installation and ongoing support</h2><p>We also assist with installation, commissioning and maintenance for the systems we supply.</p><Link to="/contact" className="site-text-link">Discuss your requirements <ArrowRight size={17} /></Link></div></section><div className="site-legacy-section"><Products /></div></>; }

function About() { return <><PageIntro title="A local partner for reliable power." text="Power Link Technologies serves homes and businesses across Bangalore with power backup, solar and security systems." /><section className="site-container site-about"><div><h2>Here when you need us.</h2><p>Founded by Venkatesan K in 2008, we work with customers to understand their needs and help them choose suitable equipment.</p><p>From the first conversation through installation and maintenance, our focus is straightforward advice and dependable service.</p><Link className="site-button" to="/contact">Contact our team <ArrowRight size={18} /></Link></div><img src="/prj/ups/u2.jpg" alt="Power backup installation" /></section></>; }

function Contact() { return <><PageIntro title="Tell us what you need." text="Have a question about a system or an installation? Reach out to our Bangalore team." /><section className="site-container site-contact-grid"><div><h2>Start a conversation</h2><p>Share your requirements and we’ll help you explore the right options.</p><a className="site-button" href={whatsappHref('your products and services')} target="_blank" rel="noreferrer">Message us on WhatsApp <ArrowRight size={18} /></a></div><div className="site-contact-details"><a href={`tel:${PHONE_TEL}`}><Phone size={20} /><span><strong>Call us</strong>{PHONE_DISPLAY}</span></a><a href={EMAIL_HREF}><Mail size={20} /><span><strong>Email us</strong>{EMAIL}</span></a><a href={MAP_URL} target="_blank" rel="noreferrer"><MapPin size={20} /><span><strong>Visit us</strong>{ADDRESS}</span></a></div></section></>; }

function ProjectGallery() {
  const [selected, setSelected] = useState<Record<number, number>>({});
  return <section className="site-container site-projects" aria-label="Completed projects">{PROJECTS.map(project => {
    const active = selected[project.id] ?? 0;
    return <article className="site-project" key={project.id}><div className="site-project-visual"><a href={project.images[active]} target="_blank" rel="noreferrer" aria-label={`Open full-size photo of ${project.title}`}><img className="site-project-main-image" src={project.images[active]} alt={project.title} loading="lazy" /></a>{project.images.length > 1 && <div className="site-project-thumbnails" aria-label={`Photos of ${project.title}`}>{project.images.map((image, index) => <button key={image} type="button" aria-label={`Show photo ${index + 1} of ${project.title}`} aria-pressed={active === index} onClick={() => setSelected(current => ({ ...current, [project.id]: index }))}><img src={image} alt="" loading="lazy" /></button>)}</div>}</div><div className="site-project-details"><div className="site-project-meta"><span>{project.kind}</span><span>{project.year}</span></div><h2>{project.title}</h2><p>{project.body}</p><p className="site-project-location"><MapPin size={16} />{project.location}</p><a href={whatsappHref(`a project like "${project.title}"`)} target="_blank" rel="noreferrer" className="site-text-link">Enquire about a similar project <ArrowRight size={17} /></a></div></article>;
  })}</section>;
}

export default function Index() {
  const { pathname } = useLocation();
  return <div className="site-shell"><Header /><main>{pathname === '/services' ? <Services /> : pathname === '/projects' ? <><PageIntro title="Work we’re proud to stand behind." text="A closer look at power and solar installations for customers in and around Bangalore." /><ProjectGallery /></> : pathname === '/about' ? <About /> : pathname === '/contact' ? <Contact /> : <Home />}</main><SiteFooter /><ChatBot /></div>;
}
