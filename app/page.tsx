import Rail from "@/components/Rail";
import Reveal from "@/components/Reveal";
import TopoBg from "@/components/TopoBg";
import { FaAward } from "react-icons/fa";
import { toolGroups, certs, projects, jobs, others } from "@/lib/data";

export default function Home() {
  return (
    <>
      <TopoBg />
      <nav className="nav">
        <a href="#inicio" className="brand"><img src="/logo.png" alt="" />Álvaro Cáceres Leiva</a>
        <div className="links"><a href="#experiencia">Experiencia</a><a href="#proyectos">Proyectos</a><a href="#herramientas">Herramientas</a><a href="#certificaciones">Certificaciones</a><a href="#contacto" className="cta">Contacto</a></div>
      </nav>
      <Rail />
      <main>
        <header className="hero" id="inicio">
          <div className="hero-t">
            <p className="kicker">Ingeniero en Informática Empresarial</p>
            <h1>Álvaro<br /><span style={{ whiteSpace: 'nowrap' }}>Cáceres Leiva</span></h1>
            <p className="motto">Escala a conciencia. <em>Asegura cada paso.</em></p>
            <p className="lead">Transformo datos en decisiones y construyo el software que los respalda. Business Intelligence, desarrollo full stack y automatización con IA.</p>
            <div className="btns"><a className="btn p" href="#proyectos">Ver proyectos</a><a className="btn" href="#contacto">Contacto</a></div>
          </div>
          <div className="hero-v" aria-hidden="true">
            <span className="ring r1" /><span className="ring r2" /><span className="ring r3" />
            <img src="/logo.png" alt="" />
          </div>
        </header>
        <div className="marquee" aria-hidden="true"><div className="track">
          {[...toolGroups.flatMap((g) => g.tools), ...toolGroups.flatMap((g) => g.tools)].map(({ name, icon: Icon, color }, i) => (
            <span key={i}><Icon style={{ color }} />{name.replace(" (aprendiendo)", "")}</span>
          ))}
        </div></div>

        <section id="experiencia" data-h>
          <h2>Experiencia</h2>
          <p className="sub">De la integración ERP a la modernización de sistemas y gestión operativa.</p>
          {jobs.map((j) => (
            <Reveal key={j.company} className="job">
              <h3>{j.company}</h3>
              <div className="m">{j.place} · {j.period}</div>
              {j.roles.map((r) => (
                <div className="role" key={r.title}>
                  <div className="role-h"><b>{r.title}</b><span>{r.period}</span></div>
                  <ul>{r.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                  {r.tags && <div className="tags">{r.tags.map((t) => <span key={t}>{t}</span>)}</div>}
                </div>
              ))}
            </Reveal>
          ))}
          <h3 className="others-t">Otras experiencias</h3>
          <div className="others">
            {others.map((o, i) => (
              <Reveal key={o.title} delay={(i % 3) * 70}>
                <article className="via other">
                  <h3>{o.title}</h3>
                  <div className="m">{o.org} · {o.period}</div>
                  <p>{o.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="proyectos" data-h>
          <h2>Proyectos</h2>
          <p className="sub">Los que mejor muestran cómo trabajo.</p>
          <div className="vias">
            {projects.map((p, i) => (
              <Reveal key={p.t} delay={i * 70}><article className="via"><h3>{p.t}</h3><p>{p.d}</p><div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div></article></Reveal>
            ))}
          </div>
        </section>

        <section id="herramientas" data-h>
          <h2>Herramientas</h2>
          <p className="sub">Con lo que trabajo y con lo que estoy aprendiendo.</p>
          {toolGroups.map((g) => (
            <Reveal key={g.title} className="grp"><h3>{g.title}</h3>
              <div className="tiles">{g.tools.map(({ name, icon: Icon, color }) => (
                <div className="tile" key={name}><Icon className="ico" style={{ color }} aria-hidden />{name}</div>
              ))}</div>
            </Reveal>
          ))}
        </section>

        <section id="certificaciones" data-h>
          <h2>Certificaciones</h2>
          <p className="sub">Formación continua en datos, seguridad y desarrollo.</p>
          <div className="certs">{certs.map((c, i) => <Reveal key={c} delay={(i % 4) * 70}><div className="cert"><FaAward aria-hidden />{c}</div></Reveal>)}</div>
        </section>

        <footer id="contacto" data-h>
          <h2>¿Automatizamos algo juntos?</h2>
          <p className="sub">Escríbeme y vemos qué proceso te quita más tiempo.</p>
          <div className="btns"><a className="btn p" href="mailto:alvmateocl@gmail.com">Escribir por correo</a><a className="btn" href="https://linkedin.com/in/alvaro-mateo-caceres-leiva">LinkedIn</a><a className="btn" href="https://github.com/alvaroRock">GitHub</a></div>
        </footer>
      </main>
    </>
  );
}
