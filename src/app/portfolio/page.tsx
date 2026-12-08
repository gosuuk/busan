import Image from "next/image";
import Link from "next/link";
import Archive from "./archive";
import { live, media, meta, pathFor, profile } from "./data";
import s from "./portfolio.module.css";

export const metadata = meta("박성욱의 작업 노트 | 풀스택 개발자 이력서", profile.intro, live);

const selected = [
  { slug: "wellness-dive", title: "웰니스다이브 플랫폼", caption: "티켓 예약 · 북클럽 · 쇼핑몰 · 통합 어드민", image: "incheon-wavehall", style: "event" },
  { slug: "balance-fitter", title: "밸런스피터", caption: "운동 추천·수업 재생", image: "balance-recommendation", style: "fitness" },
  { slug: "k-lingo", title: "K-Lingo", caption: "AI 음성·발음 평가", image: "klingo-roleplay", style: "speech" },
];

export default async function Portfolio({ searchParams }: { searchParams: Promise<{ field?: string }> }) {
  const { field } = await searchParams;
  return <main id="content">
    <div className={s.cover}><Image src={media + "journal-cover.webp"} alt="" fill sizes="100vw" priority /></div>
    <div className={s.document}>
      <header id="profile" className={s.profile}><div className={s.book} aria-hidden="true">⌘</div>
        <h1>박성욱의 작업 노트</h1>
        <p className={s.role}>풀스택 개발자 <span>·</span> 휴먼밸런스 R&amp;D센터</p>
        <p className={s.intro}>{profile.intro}</p>
        <details className={s.approach}><summary>현장에서 일하는 방식</summary><p>{profile.approach}</p></details>
      </header>
      <section className={s.selected}><h2>대표 프로젝트</h2><div className={s.galleryCards}>{selected.map(p =>
        <Link href={pathFor(p.slug)} key={p.slug}><div data-cover={p.style}><Image alt="" src={media + p.image + ".webp"} fill sizes="(max-width: 650px) 50vw, 28vw"/></div>
          <strong>{p.title}</strong><small>{p.caption}</small></Link>)}</div></section>
      <Archive field={field}/>
      <section id="experience" className={s.section}><h2>경력</h2>{profile.experience.map(e => <article key={e.org} className={s.career}><small>{e.period}</small><div><h3>{e.org}</h3><b>{e.role}</b><p>{e.detail}</p></div></article>)}</section>
      <section id="skills" className={s.section}><h2>기술 경험</h2><dl className={s.props}>{profile.skills.map(e => <div key={e.title}><dt>{e.title}</dt><dd>{e.text}</dd></div>)}</dl></section>
      <section id="education" className={s.section}><h2>학력·교육</h2>{profile.education.map(e => <article className={s.career} key={e.title}><small>{e.period}</small><div><h3>{e.title}</h3><p>{e.text}</p></div></article>)}<p className={s.quals}>{profile.qualifications}</p></section>
    </div>
  </main>;
}
