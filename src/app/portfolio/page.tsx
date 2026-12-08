import Link from "next/link";
import Image from "next/image";
import Archive from "./archive";
import {live,media,meta,pathFor,profile,projects} from "./data";
import s from "./portfolio.module.css";

export const metadata=meta("박성욱 | 풀스택 개발자 포트폴리오","예약·정산·수업 운영부터 AI 학습 앱과 커머스까지, 박성욱이 설계하고 운영한 프로젝트와 경력.",live);
export default function Portfolio() {
  return <main id="content">
    <section className={s.hero}><div className={s.frame}><div className={s.intro}><p className={s.byline}>박성욱 <span>/</span> 풀스택 개발자</p>
    <h1>현장에서 배운 것을<br/>코드에 담습니다.</h1>
    <p className={s.lead}>트레이너의 수업 일지가 월 급여가 되고, 취소된 좌석이 다음 참가자의 티켓이 되도록. 웹과 앱을 만들고 현장에서 운영합니다.</p>
    <a className={s.primary} href="#projects">프로젝트 살펴보기 <span aria-hidden="true">↓</span></a></div>
    <Link href={pathFor("wellness-festa")} className={s.heroWork}><div className={s.photo}>
    <Image src={media+"incheon-wavehall.webp"} alt="인천 웰니스 페스타 상상플랫폼에서 참가자들이 함께 수업하는 현장" width={463} height={309} priority sizes="(max-width: 800px) 90vw, 44vw" />
    </div><div className={s.caption}><div><small>현장 기록 · 2026</small><strong>인천 웰니스 페스타</strong></div><b aria-hidden="true">↗</b></div></Link></div></section>
    <section className={s.featured}><div className={s.frame}><h2>개발 사례 들여다보기</h2><div className={s.features}>
    <Link className={s.feature} href={pathFor("humanbalance-erp")}><div className={s.metric}><small>본부 월 정산 확인 시간</small><div>3일 <em>→</em> 30분</div><span>수업 기록 · 회원 확인 · 인센티브 계산</span></div><h3>휴먼밸런스 ERP ↗</h3><p>한 번 기록한 PT 수업을 본부 정산표까지 연결했습니다.</p></Link>
    <Link className={s.feature} href={pathFor("balance-fitter")}><div className={s.screen}><div>운동 시퀀스<br/><b>다음 동작 추천</b></div><Image src={media+"balance-recommendation.webp"} width={654} height={1600} alt="밸런스피터 운동 추천 화면"/></div><h3>밸런스피터 ↗</h3><p>GX 수업에서 강사가 동작을 찾고 이어 붙이는 과정을 개선했습니다.</p></Link>
    <Link className={s.feature} href={pathFor("k-lingo")}><div className={s.app}><Image src={media+"klingo-roleplay.webp"} width={737} height={1600} alt="K-Lingo 롤플레이 학습 화면"/><Image src={media+"klingo-listening.webp"} width={737} height={1600} alt="K-Lingo 듣기 학습 화면"/></div><h3>K-Lingo ↗</h3><p>학습자의 녹음이 발음 평가를 거쳐 화면에 돌아오는 구조를 설계했습니다.</p></Link>
    </div></div></section>
    <section className={s.block} id="projects"><div className={s.frame}><h2>프로젝트 전체 보기</h2><Archive entries={projects.map(({slug,title,subtitle,category,period})=>({slug,title,subtitle,category,period}))}/></div></section>
    <section id="experience" className={s.bio}><div className={s.frame}><aside><h2>경력과 기술</h2><p>{profile.approach}</p></aside><div>{profile.experience.map(e=><article key={e.org}><small>{e.period}</small><h3>{e.org}</h3><strong>{e.role}</strong><p>{e.detail}</p></article>)}<h3 className={s.sub}>기술 경험</h3>{profile.skills.map(e=><div className={s.line} key={e.title}><strong>{e.title}</strong><p>{e.text}</p></div>)}<h3 className={s.sub}>학력·교육</h3>{profile.education.map(e=><div className={s.line} key={e.title}><small>{e.period}</small><strong>{e.title}</strong><p>{e.text}</p></div>)}<div className={s.line}><strong>자격</strong><p>{profile.qualifications}</p></div></div></div></section>
  </main>;
}
