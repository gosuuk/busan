import Image from "next/image";
import Link from "next/link";
import Archive from "./archive";
import { live, media, meta, pathFor, profile } from "./data";
import s from "./portfolio.module.css";

export const metadata = meta("박성욱의 작업 노트 | 풀스택 개발자 이력서", profile.intro, live);

const selected = [
  { slug: "wellness-dive", title: "웰니스다이브 플랫폼", caption: "티켓 예약·북클럽·쇼핑몰과 통합 어드민", image: "admin/ticket-sessions", width: 1649, height: 919 },
  { slug: "mask-hero", title: "Mask Hero", caption: "게임 API 배포와 AWS 아키텍처 설계", image: "mask-topology", width: 1480, height: 860 },
  { slug: "sober-marathon", title: "단주마라톤", caption: "BLE 측정기에서 연구진 웹까지", image: "sober-board", width: 1977, height: 1722 },
];

export default async function Portfolio({ searchParams }: { searchParams: Promise<{ field?: string }> }) {
  const { field } = await searchParams;
  return <main id="content">
    <div className={s.document}>
      <header id="profile" className={s.profile}>
        <h1>{profile.name}</h1>
        <p className={s.role}>{profile.role}</p>
        <p className={s.intro}>{profile.intro}</p>
        <p className={s.currentRole}>{profile.experience[0].org} {profile.experience[0].role} <a href="#experience">경력 보기</a></p>
      </header>
      <Link className={s.fieldReport} href={pathFor("wellness-festa") + "#result"}>
        <Image src={media + "incheon-wavehall.webp"} alt="인천 상상플랫폼에서 열린 웰니스 페스타 클래스 현장" width={463} height={309} sizes="(max-width: 600px) 90vw, 510px" priority />
        <div className={s.fieldNumbers}>
          <strong>인천 웰니스 페스타</strong><span>10,760<small>명</small></span>
          <p>4권역 전체 관람·참여</p><small>클래스 실참여 1,404명 · 예약·QR 이용 편의 96.9%</small>
        </div>
      </Link>
      <Link className={s.erpResult} href={pathFor("humanbalance-erp") + "#result"}>
        <div><strong>휴먼밸런스 ERP</strong><small>본부의 PT 월 정산 확인 시간</small></div>
        <b>3일 → 30분</b>
      </Link>
      <section className={s.selected}><h2>대표 프로젝트</h2><div className={s.caseShelf}>{selected.map(p =>
        <Link href={pathFor(p.slug)} key={p.slug}>
          <div className={s.casePreview}><Image alt="" src={media + p.image + ".webp"} width={p.width} height={p.height} sizes="(max-width: 540px) 130px, 290px" /></div>
          <div><strong>{p.title}</strong><small>{p.caption}</small></div>
        </Link>)}</div></section>
      <Archive field={field}/>
      <section id="experience" className={s.section}><h2>경력</h2><p className={s.workApproach}>{profile.approach}</p>{profile.experience.map(e => <article key={e.org} className={s.career}><small>{e.period}</small><div><h3>{e.org}</h3><b>{e.role}</b><p>{e.detail}</p></div></article>)}</section>
      <section id="skills" className={s.section}><h2>기술 경험</h2><dl className={s.props}>{profile.skills.map(e => <div key={e.title}><dt>{e.title}</dt><dd>{e.text}</dd></div>)}</dl></section>
      <section id="education" className={s.section}><h2>학력·교육</h2>{profile.education.map(e => <article className={s.career} key={e.title}><small>{e.period}</small><div><h3>{e.title}</h3><p>{e.text}</p></div></article>)}<p className={s.quals}>{profile.qualifications}</p></section>
    </div>
  </main>;
}
