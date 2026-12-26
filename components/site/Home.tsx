'use client'
import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'
import SplitText from '@/components/reactbits/SplitText'
import TextPressure from '@/components/reactbits/TextPressure'
import { ForestStudy } from './ForestStudy'
import { Services } from './Services'
import { art } from './Schematics'
import { career, links, more, orgs, projects, tools } from './content'

const Topography = dynamic(() => import('@/components/reactbits/Topography'), { ssr: false })

function Title({ text }: { text: string }) {
  return <SplitText tag="span" text={text} splitType="lines" mask textAlign="left" delay={80} duration={0.8} rootMargin="0px" from={{ yPercent: 105 }} to={{ yPercent: 0 }} />
}
/** Contours draw only while the cover is on screen. */
function Cover() {
  const ref = useRef<HTMLDivElement>(null)
  const [on, set] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => set(e.isIntersecting))
    io.observe(ref.current!)
    return () => io.disconnect()
  }, [])
  return <div className="cover" ref={ref} aria-hidden="true">{on && <Topography color="#12201d" lightMode lineCount={26} lineWidth={1.1} elevation={1.25} glow={0} depthOfField={0} fog={0.5} speed={0.1} tilt={38} opacity={0.75} clickEffect="pulse" />}</div>
}

/** Opens a shared link at its section, then turns on smooth scrolling. Doing both at once would stop the jump halfway. */
function useSharedLink() {
  useEffect(() => {
    const land = () => {
      const id = decodeURIComponent(location.hash.slice(1))
      if (id && id !== 'home') document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
      requestAnimationFrame(() => document.documentElement.classList.add('ready'))
    }
    const t = window.setTimeout(land, 120)
    return () => window.clearTimeout(t)
  }, [])
}

export default function Home() {
  useSharedLink()
  return (
    <>
      <a className="skip" href="#projects">Skip to projects</a>
      <header className="top">
        <a className="brand" href="#home">Shaf Haider</a>
        <nav aria-label="Main"><a href="#services">Services</a><a href="#projects">Projects</a><a href="#about">About</a><a className="cta" href="#contact">Contact</a></nav>
      </header>
      <main>
        <section className="hero" id="home">
          <Cover />
          <div className="wrap">
            <h1><SplitText tag="span" text="GIS Expert in remote sensing, GeoAI and web mapping" splitType="lines" mask trigger="load" textAlign="left" delay={90} duration={0.9} from={{ yPercent: 105 }} to={{ yPercent: 0 }} /></h1>
            <div className="intro">
              <p>I’m Shaf Haider, a geoinformatics engineer from NUST. I lead geospatial work on national projects at GISPLUS and take on freelance projects through Upwork.</p>
              <p className="acts"><a className="btn" href="#projects">See projects</a><a className="btn line" href={links.upwork} target="_blank" rel="noreferrer">Hire me on Upwork</a></p>
            </div>
          </div>
        </section>

        <section className="orgs" aria-labelledby="orgs-t">
          <div className="wrap">
            <h2 id="orgs-t"><Title text="Organisations behind my projects" /></h2>
            <ul>{orgs.map((o) => <li key={o.name}><h3>{o.href ? <a href={o.href} target="_blank" rel="noreferrer">{o.name}</a> : o.name}</h3><p>{o.role}</p></li>)}</ul>
          </div>
        </section>

        <Services />

        <section id="projects" aria-labelledby="proj-t">
          <div className="wrap proj-head"><h2 id="proj-t"><Title text="Selected projects" /></h2><p className="lead">What I was responsible for, and how each one was done. The drawings explain the method; they are not project data.</p></div>
          <ForestStudy />
          {projects.map((p, i) => {
            const Art = art[p.id]
            return (
              <article key={p.id} id={`project-${p.id}`} className={`proj ${p.id} ${i % 2 ? '' : 'flip'}`} aria-labelledby={`p-${p.id}`}>
                <div className="proj-art"><Art /></div>
                <div className="proj-copy">
                  <h3 id={`p-${p.id}`}>{p.title}</h3>
                  <p className="lead">{p.what}</p>
                  <ul>{p.how.map((h) => <li key={h}>{h}</li>)}</ul>
                  <dl><div><dt>Role</dt><dd>{p.role}</dd></div><div><dt>For</dt><dd>{p.client}</dd></div><div><dt>Tools</dt><dd>{p.tools}</dd></div></dl>
                  {p.link && <a className="btn" href={p.link[1]} target="_blank" rel="noreferrer">{p.link[0]}</a>}
                </div>
              </article>
            )
          })}
          <div className="wrap more">{more.map(([t, x]) => <div key={t}><h3>{t}</h3><p>{x}</p></div>)}</div>
        </section>

        <section className="about" id="about" aria-labelledby="ab">
          <div className="wrap">
            <div className="about-intro">
              <h2 id="ab"><Title text="Engineer, analyst and team lead" /></h2>
              <p className="lead">I work across the whole chain: collecting data, training models, checking results and putting the maps in people’s hands.</p>
            </div>
            <div>
              <ol className="career">{career.map(([y, t, x]) => <li key={t}><span>{y}</span><div><h3>{t}</h3><p>{x}</p></div></li>)}</ol>
              <h3 className="tools-t">Tools</h3>
              <dl className="tools">{tools.map(([t, x]) => <div key={t}><dt>{t}</dt><dd>{x}</dd></div>)}</dl>
            </div>
          </div>
        </section>
      </main>
      <footer className="contact" id="contact">
        <div className="wrap">
          <h2><Title text="Have a GIS project? Let’s talk." /></h2>
          <a className="mail" href={`mailto:${links.email}`}>{links.email}</a>
          <p className="links"><a href={links.upwork} target="_blank" rel="noreferrer">Upwork</a><a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={links.github} target="_blank" rel="noreferrer">GitHub</a><span>Based in Pakistan, working remotely.</span></p>
          <div className="name"><TextPressure text="Shaf Haider" fontFamily="var(--font-sans)" fontUrl="" width weight italic={false} flex textColor="#12201d" minFontSize={36} /></div>
        </div>
      </footer>
    </>
  )
}
