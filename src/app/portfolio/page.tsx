import Image from "next/image";
import Link from "next/link";
import Archive from "./archive";
import hiring from "./content/hiring.json";
import { caseVisuals, live, media, meta, pathFor, pdf, profile, projects, resume } from "./data";
import s from "./portfolio.module.css";

export const metadata = meta("박성욱 | 풀스택 개발자 포트폴리오", hiring.intro, live);

export default async function Portfolio({ searchParams }: { searchParams: Promise<{ field?: string }> }) {
  const { field } = await searchParams;
  return <main id="content" className={s.document}>
    <header id="profile" className={s.editorialHero}>
      <div className={s.heroText}>
        <p className={s.byline}>{profile.name} <span>{profile.role}</span></p>
        <h1>{hiring.headline}</h1>
        <p className={s.heroIntro}>{hiring.intro}</p>
        <p className={s.heroStack}>{hiring.stack}</p>
        <div className={s.heroLinks}>
          <a href={resume} download="박성욱_이력서.pdf">이력서 PDF <span aria-hidden="true">↓</span></a>
          <a href={pdf} download="박성욱_프로젝트_포트폴리오.pdf">상세 포트폴리오 <span aria-hidden="true">↓</span></a>
        </div>
      </div>
      <figure className={s.heroPhoto}>
        <Image src={media + "incheon-wavehall.webp"} alt="인천 웰니스 페스타에서 참가자들이 함께 운동하는 모습" width={463} height={309} sizes="(max-width: 900px) 92vw, 44vw" priority />
        <figcaption><Link href={pathFor("wellness-festa")}>2026 인천 웰니스 페스타 <span>상상플랫폼 현장</span><span aria-hidden="true">↗</span></Link></figcaption>
      </figure>
    </header>

    <nav className={s.proofStrip} aria-label="주요 프로젝트 성과">
      <Link href={pathFor("wellness-festa") + "#result"}><strong>10,760명</strong><span>페스타 4권역 전체 관람·참여</span></Link>
      <Link href={pathFor("wellness-festa") + "#result"}><strong>1,404명</strong><span>클래스 실참여 · 예약 참석과 현장 참여 합계</span></Link>
      <Link href={pathFor("humanbalance-erp") + "#result"}><strong>3일 → 30분</strong><span>본부 PT 월 정산 확인 시간</span></Link>
    </nav>

    <section id="selected" className={s.section}>
      <header className={s.sectionTitle}><h2>대표 프로젝트</h2><a href="#projects">전체 {projects.length}개 프로젝트 ↓</a></header>
      <div className={s.editorialGrid}>
        {hiring.featured.map(entry => {
          const project = projects.find(p => p.slug === entry.slug);
          if (!project) return null;
          const fallback = caseVisuals[entry.slug].diagram;
          const picture = entry.image && entry.width && entry.height ?
            { file: entry.image, width: entry.width, height: entry.height } : fallback;
          return <article key={entry.slug} className={s.editorialCard} data-project={entry.slug}>
            <Link href={pathFor(entry.slug)} className={s.featureLink}>
              <div className={s.featurePicture}>
                <Image src={media + picture.file} alt="" width={picture.width} height={picture.height} sizes="(max-width: 650px) 90vw, 40vw" />
              </div>
              <div className={s.featureText}>
                <small>{entry.label}</small>
                <h3>{project.title}</h3>
                <p className={s.featureHeadline}>{entry.headline}</p>
                <p>{entry.contribution}</p>
                {entry.metric && <div className={s.cardMetric}><strong>{entry.metric}</strong><span>{entry.metricLabel}</span></div>}
                <span className={s.cardAction}>프로젝트 상세 <span aria-hidden="true">↗</span></span>
              </div>
            </Link>
          </article>;
        })}
      </div>
    </section>

    <section id="experience" className={s.section}>
      <h2>경력</h2>
      <p className={s.workApproach}>{profile.approach}</p>
      {profile.experience.map(e => <article key={e.org} className={s.career}><small>{e.period}</small><div><h3>{e.org}</h3><b>{e.role}</b><p>{e.detail}</p></div></article>)}
    </section>
    <Archive field={field} />
    <section id="skills" className={s.section}><h2>기술 경험</h2><dl className={s.props}>{profile.skills.map(e => <div key={e.title}><dt>{e.title}</dt><dd>{e.text}</dd></div>)}</dl></section>
    <section id="education" className={s.section}><h2>학력·교육</h2>{profile.education.map(e => <article className={s.career} key={e.title}><small>{e.period}</small><div><h3>{e.title}</h3><p>{e.text}</p></div></article>)}<p className={s.quals}>{profile.qualifications}</p></section>
  </main>;
}
