import adminScreens from "../../content/admin-screens.json";
import outcomeData from "../../content/project-outcomes.json";
import figureData from "../../content/project-figures.json";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { base, live, media, meta, pathFor, projects, wellnessHub, wellnessModules } from "../../data";
import { categories, fieldQuery } from "../../navigation";
import s from "../../portfolio.module.css";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ field?: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = projects.find(p => p.slug === slug);
  return p ? meta(p.title + " | 박성욱의 작업 노트", p.summary, live + "/projects/" + slug) : {};
}

const outcomes: Partial<Record<string, { metrics: {value: string; label: string}[]; decision: string }>> = outcomeData;
const projectFigures: Partial<Record<string, {file: string; title: string; body: string; width: number; height: number; source: string | null}[]>> = figureData;

const galleries: Record<string, [string, string, number, number][]> = {
  "sober-marathon": [["sober-board", "단주마라톤 연구용 측정기의 센서·BLE·전원 배선도", 1977, 1722]],
  "mask-hero": [["mask-topology", "Mask Hero AWS의 게임 요청·배포·데이터·에셋·운영 경로", 1480, 860]],
  "wellness-festa": [["incheon-booking-site", "2026 행사 예약 웹 화면", 1190, 625], ["incheon-ganghwa", "강화 권역 야외 클래스", 463, 309]],
  "balance-fitter": [["balance-recommendation", "스쿼트 선택 후 다음 동작 추천", 654, 1600]],
  "k-lingo": [["klingo-roleplay", "롤플레이 학습 화면", 737, 1600], ["klingo-listening", "듣기 학습 화면", 737, 1600]],
};

export default async function Case({ params, searchParams }: Props) {
  const { slug } = await params;
  const { field } = await searchParams;
  const index = projects.findIndex(p => p.slug === slug);
  if (index < 0) notFound();
  const p = projects[index];
  const previous = projects[index - 1];
  const next = projects[index + 1];
  const category = categories.find(c => c.label === p.category);
  const back = base + fieldQuery(category?.id === field ? field : undefined) + "#project-" + slug;
  const outcome = outcomes[slug];
  const figures = projectFigures[slug];
  const galleryTitle = slug === "mask-hero" ? "AWS 아키텍처 구성도" :
    slug === "sober-marathon" ? "시제품 배선도" : "실제 화면·현장";
  const figureTitle = slug === "mask-hero" ? "AWS 아키텍처 원본" :
    slug === "wellness-dive" || slug === "wellness-festa" ? "웰니스다이브 아키텍처" :
    slug === "sober-marathon" ? "앱·관리자 화면과 센서 시험" : "제품·운영 화면";
  const figureJump = slug === "wellness-admin" ? {id: "screens", title: "어드민 화면 6종"} :
    figures ? {id: "evidence", title: figureTitle} :
    galleries[slug] ? {id: "screens", title: galleryTitle} : undefined;
  const toc = [
    ...(outcome ? [{ id: "impact", title: "성과와 설계 판단" }] : []),
    ...(figures ? [{ id: "evidence", title: figureTitle }] : []),
    { id: "context", title: "문제와 업무 흐름" },
    ...p.sections.map((x, i) => ({ id: "decision-" + (i + 1), title: x.title })),
    ...(slug === "wellness-admin" ? [{ id: "screens", title: "실제 어드민 화면 6종" }] : []),
    ...(galleries[slug] ? [{ id: "screens", title: galleryTitle }] : []),
    { id: "result", title: "운영 결과" },
  ];
  return <main id="content" className={s.detail}>
    <Link href={back} className={s.back}>← 프로젝트 목록</Link>
    <header className={s.caseTitle}><h1>{p.title}</h1><p>{p.subtitle}</p>
      {figureJump && <a className={s.figureJump} href={"#" + figureJump.id}>{figureJump.title} 보기 ↓</a>}
    </header>
    <dl className={s.props}>
      {[["분야", p.category], ["기간", p.period], ["소속·협업", p.org], ["담당 역할", p.role], ["기술", p.stack.join(" · ")]].map(([name, value]) =>
        <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
      {p.links.length > 0 && <div><dt>관련 링크</dt><dd>{p.links.map(l => <a key={l.url} href={l.url} target="_blank" rel="noreferrer">{l.label} ↗</a>)}</dd></div>}
    </dl>
    <p className={s.summary}>{p.summary}</p>
    {outcome && <section id="impact" className={s.impact}>
      <h2>성과와 설계 판단</h2>
      <ul className={s.impactMetrics}>{outcome.metrics.map(metric =>
        <li key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></li>)}</ul>
      <p>{outcome.decision}</p>
    </section>}
    {slug === wellnessHub && <nav className={s.modules} aria-label="웰니스다이브 시스템별 상세 문서">
      {wellnessModules.map(m => <Link key={m.slug} href={pathFor(m.slug)}><strong>{m.label}</strong><small>{m.detail} ↗</small></Link>)}
    </nav>}
    {slug === wellnessHub && <Link className={s.hubLink} href={pathFor("wellness-admin") + "#screens"}>통합 어드민 실제 화면 6종 보기 →</Link>}
    {wellnessModules.some(m => m.slug === slug) && <Link className={s.hubLink} href={pathFor(wellnessHub)}>← 웰니스다이브 플랫폼 개요</Link>}
    <nav className={s.toc} aria-label="이 문서의 목차"><strong>이 문서의 목차</strong>{toc.map(x => <a key={x.id} href={"#" + x.id}>{x.title}</a>)}</nav>
    {figures && <section className={s.chapter} id="evidence">
      <h2>{figureTitle}</h2>
      <div className={s.evidenceGrid} data-single={figures.length === 1}>
        {figures.map(figure => {
          const url = media + figure.file;
          return <figure key={figure.file}>
            <a href={url} target="_blank" rel="noreferrer" aria-label={figure.title + " 크게 보기 (새 창)"}>
              <Image src={url} alt={figure.title} width={figure.width} height={figure.height} sizes="(max-width: 760px) 90vw, 760px" />
            </a>
            <figcaption>
              <h3>{figure.title}</h3><p>{figure.body}</p>
              {figure.source && <small>{figure.source}</small>}
            </figcaption>
          </figure>;
        })}
      </div>
    </section>}
    <section id="context" className={s.chapter}><h2>문제와 업무 흐름</h2><p>{p.brief}</p>
      <ol className={s.flow}>{p.flow.map(f => <li key={f}>{f}</li>)}</ol></section>
    {p.sections.map((sec, i) => <section className={s.chapter} key={sec.title} id={"decision-" + (i + 1)}><h2>{sec.title}</h2><p>{sec.body}</p></section>)}
    {slug === "wellness-admin" && <section className={s.chapter} id="screens">
      <h2>실제 어드민 화면</h2>
      <nav className={s.screenIndex} aria-label="어드민 화면 바로가기">{adminScreens.map(screen =>
        <a key={screen.file} href={"#screen-" + screen.file}>{screen.title}</a>)}</nav>
      {adminScreens.map(screen => {
        const src = media + "admin/" + screen.file + ".webp";
        return <figure key={screen.file} id={"screen-" + screen.file} className={s.screenFigure}>
          <figcaption><small>{screen.group}</small><h3>{screen.title}</h3><p>{screen.body}</p></figcaption>
          <a href={src} target="_blank" rel="noreferrer" aria-label={screen.title + " 크게 보기 (새 창)"}>
            <Image src={src} alt={screen.alt} width={screen.width} height={screen.height} sizes="(max-width: 760px) 90vw, 760px" />
            <span>화면 크게 보기 ↗</span>
          </a>
        </figure>;
      })}
    </section>}
    {galleries[slug] && <section className={s.chapter} id="screens"><h2>{galleryTitle}</h2><div className={s.shots}>{galleries[slug].map(([file, label, width, height]) =>
      <figure key={file}><a href={media + file + ".webp"} target="_blank" rel="noreferrer" aria-label={label + " 원본 새 창에서 보기"}><Image src={media + file + ".webp"} alt={label} width={width} height={height}/></a><figcaption>{label} ↗</figcaption></figure>)}</div></section>}
    <section className={s.outcome} id="result"><h2>운영 결과</h2><p>{p.result}</p><small>{p.evidence}</small></section>
    <Link className={s.back} href={back}>← 프로젝트 목록으로 돌아가기</Link>
    <nav className={s.neighbors} aria-label="인접 프로젝트">{previous && <Link href={pathFor(previous.slug)}><small>이전 문서</small>← {previous.title}</Link>}{next && <Link href={pathFor(next.slug)}><small>다음 문서</small>{next.title} →</Link>}</nav>
  </main>;
}
