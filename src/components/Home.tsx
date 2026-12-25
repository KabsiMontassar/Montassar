import Image from "next/image";
import { BsArrowReturnRight } from "react-icons/bs";
import { IoTriangleSharp } from "react-icons/io5";
import { LuArrowUpRight } from "react-icons/lu";
import { SlSocialLinkedin } from "react-icons/sl";
import { VscGithubAlt } from "react-icons/vsc";
import { email, github, linkedin, projects, type Content } from "@/content";
import portrait from "@/images/portrait.webp";
import Circle from "./Circle";
import CopyEmail from "./CopyEmail";
import Magnet from "./Magnet";
import Marquee from "./Marquee";
import { Curtains, Panel } from "./Panel";
import Reveal from "./Reveal";
import Skills from "./Skills";
import Spotlight from "./Spotlight";
import { MergeTitle, SplitTitle } from "./Titles";

export default function Home({ t }: { t: Content }) {
  return (
    <main id="top">
      <section className="hero">
        <h1>
          {t.hero.title[0]}
          <br />
          {t.hero.title[1]} <span className="wave" aria-hidden>👋</span>
        </h1>
        <div className="hero-intro">
          <p>{t.hero.intro}</p>
          <a href="#projects">{t.hero.projects}</a>
          <a href="#contact">{t.hero.contact}</a>
        </div>
        <div className="hero-foot">
          <a href="#about" className="scroll">
            {t.hero.scroll}
            <IoTriangleSharp aria-hidden />
          </a>
          <p>
            {t.hero.name}
            <br />
            Montassar
          </p>
        </div>
      </section>

      <Panel>
        <section id="about" className="about wrap">
          <div>
            <SplitTitle>{t.about.title}</SplitTitle>
            <p className="lead">{t.about.text}</p>
            <p className="signature" aria-hidden>Montassar</p>
          </div>
          <Image src={portrait} alt="Kebsi Montassar" />
        </section>

        <div className="ribbon" aria-hidden>
          <Marquee>Montassar Kebsi</Marquee>
          <Marquee direction={-1}>{t.about.website}</Marquee>
        </div>

        <section className="more wrap">
          <MergeTitle>{t.more.title}</MergeTitle>
          <p className="lead">{t.more.text}</p>
          <Reveal className="tilt-left"><p className="lead">{t.more.left}</p></Reveal>
          <Circle>{t.more.circle}</Circle>
          <Reveal className="tilt-right" from={50}><p className="lead">{t.more.right}</p></Reveal>
        </section>

        <section id="skills" className="centered">
          <SplitTitle>{t.skills.title}</SplitTitle>
          <Skills groups={t.skills.groups} />
        </section>

        <section id="services" className="wrap">
          <SplitTitle>{t.services.title}</SplitTitle>
          <ul className="cards">
            {t.services.items.map(([title, text]) => (
              <Spotlight key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </Spotlight>
            ))}
          </ul>
        </section>

        <section id="projects" className="projects wrap">
          <MergeTitle>{t.projects.title}</MergeTitle>
          <ol>
            {projects.map(({ name, image, link }, i) => (
              <li key={name}>
                <Reveal className="shot" from={i % 2 ? 50 : -50}>
                  <a href={link} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden>
                    <Image src={image} alt="" />
                  </a>
                </Reveal>
                <div className="info">
                  <span className="number" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                  <h3>{name}</h3>
                  <p>{t.projects.descriptions[name]}</p>
                  <Magnet>
                    <a href={link} target="_blank" rel="noreferrer" aria-label={`${t.projects.view}: ${name}`}>
                      {t.projects.view} <LuArrowUpRight aria-hidden />
                    </a>
                  </Magnet>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </Panel>

      <Curtains>
        <section id="contact" className="contact wrap">
          <SplitTitle thin={t.contact.title[0]}>{t.contact.title[1]}</SplitTitle>
          <p className="ask">
            {t.contact.lines[0]}
            <br />
            {t.contact.lines[1]}
          </p>
          <a className="mail" href={`mailto:${email}`}>
            <BsArrowReturnRight aria-hidden /> {email}
          </a>
          <div className="social">
            <Magnet>
              <a className="round" href={github} target="_blank" rel="noreferrer" aria-label="GitHub"><VscGithubAlt /></a>
            </Magnet>
            <Magnet>
              <a className="round" href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><SlSocialLinkedin /></a>
            </Magnet>
            <Magnet>
              <CopyEmail label={t.contact.copy} copied={t.contact.copied} />
            </Magnet>
          </div>
          <p className="signature" aria-hidden>Montassar</p>
          <footer>
            <p>{t.contact.thanks}</p>
            <a href="#top">{t.contact.top}</a>
          </footer>
        </section>
      </Curtains>
    </main>
  );
}
