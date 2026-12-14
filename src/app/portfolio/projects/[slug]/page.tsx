import adminScreens from "../../content/admin-screens.json";
import hiring from "../../content/hiring.json";
import outcomeData from "../../content/project-outcomes.json";
import figureData from "../../content/project-figures.json";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { base, caseVisuals, live, media, meta, pathFor, projects, wellnessHub, wellnessModules } from "../../data";
import { categories, fieldQuery } from "../../navigation";
import s from "../../portfolio.module.css";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ field?: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = projects.find(p => p.slug === slug);
  return p ? meta(p.title + " | 박성욱 포트폴리오", p.summary, live + "/projects/" + slug) : {};
}

const technical: Partial<Record<string, { question: string; choice: string; checks: string }>> = hiring.technical;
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
  const visual = caseVisuals[slug];
  const isErp = slug === "humanbalance-erp";
  const review = technical[slug];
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
    ...(review ? [{ id: "technical", title: "기술 선택과 검증" }] : []),
    ...(figures ? [{ id: "evidence", title: figureTitle }] : []),
    { id: isErp ? "ax" : "case-story", title: isErp ? "Slack 기반 업무 AX" : "문제 해결과 이미지" },
    { id: "context", title: "문제와 업무 흐름" },
    ...p.sections.map((x, i) => ({ id: "decision-" + (i + 1), title: x.title })),
    ...(slug === "wellness-admin" ? [{ id: "screens", title: "실제 어드민 화면 6종" }] : []),
    ...(galleries[slug] ? [{ id: "screens", title: galleryTitle }] : []),
    { id: "result", title: "운영 결과" },
  ];
  return <main id="content" className={s.detail}>
    <Link href={back} className={s.back}>← 프로젝트 목록</Link>
    <header className={s.caseTitle}>
      <p className={s.caseMeta}>{p.category} <span>·</span> {p.org} <span>·</span> {p.period}</p>
      <h1>{p.title}</h1><p>{p.subtitle}</p>
      <p className={s.caseIntro}>{p.summary}</p>
      <dl className={s.caseOwnership}>
        <div><dt>담당 범위</dt><dd>{p.role}</dd></div>
        <div><dt>사용 기술</dt><dd>{p.stack.join(" · ")}</dd></div>
      </dl>
      <nav className={s.caseActions} aria-label="사례 빠른 이동">
        {outcome && <a href="#impact">성과 보기</a>}
        {review && <a href="#technical">기술 선택과 검증</a>}
        {figureJump && <a href={"#" + figureJump.id}>{figureJump.title}</a>}
        <a href={isErp ? "#ax" : "#case-story"}>{isErp ? "Slack 업무 AX" : "문제 해결과 이미지"}</a>
        {p.links.map(l => <a key={l.url} href={l.url} target="_blank" rel="noreferrer">{l.label} ↗</a>)}
      </nav>
    </header>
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
    <details className={s.toc}><summary>이 문서의 목차</summary>
      <nav aria-label="이 문서의 목차">{toc.map(x => <a key={x.id} href={"#" + x.id}>{x.title}</a>)}</nav>
    </details>
    {review && <section id="technical" className={s.technical}>
      <h2>기술 선택과 검증</h2>
      <p className={s.designQuestion}>{review.question}</p>
      <dl>
        <div><dt>설계 선택</dt><dd>{review.choice}</dd></div>
        <div><dt>확인한 범위</dt><dd>{review.checks}</dd></div>
      </dl>
    </section>}
    <section id={isErp ? "ax" : "case-story"} className={s.chapter}>
      <h2>{isErp ? "회사 Slack에서 이어지는 AI 업무 처리" : "문제 해결과 이미지"}</h2>
      <dl className={s.caseStory}>
        <div><dt>어려웠던 점</dt><dd>{visual.problem}</dd></div>
        <div><dt>해결 방식</dt><dd>{visual.solution}</dd></div>
        <div><dt>확인한 내용</dt><dd>{visual.check}</dd></div>
      </dl>
      {isErp && <div className={s.slackExample}>
        <h3>Slack 대화 예시</h3>
        <dl>
          <div><dt>알림</dt><dd>월 정산 검토 기간입니다.</dd></div>
          <div><dt>직원 답장</dt><dd>이번 달 미확인 PT 세션을 지점별로 정리하고 정산 기준도 알려줘.</dd></div>
          <div><dt>AI 처리</dt><dd>ERP DB에서 미확인 세션을 조회하고 Google Drive의 관련 정산 문서를 찾아, 기준과 요약을 같은 Slack 대화로 보냅니다.</dd></div>
        </dl>
      </div>}
      <figure className={s.flowImage}>
        <a href={media + visual.diagram.file} target="_blank" rel="noreferrer" aria-label={visual.title + " 확대 (새 창)"}>
          <Image src={media + visual.diagram.file} alt={visual.steps.join(" → ")} width={visual.diagram.width} height={visual.diagram.height} sizes="(max-width: 760px) 90vw, 830px" />
        </a>
        <figcaption>{visual.title} · 업무 흐름도</figcaption>
      </figure>
      {visual.images.length > 0 && <div className={s.evidenceGrid} data-single={visual.images.length === 1}>
        {visual.images.map(item => <figure key={item.file}>
          <a href={media + item.file} target="_blank" rel="noreferrer" aria-label={item.title + " 확대 (새 창)"}>
            <Image src={media + item.file} alt={item.title} width={item.width} height={item.height} sizes="(max-width: 650px) 90vw, 720px" />
          </a>
          <figcaption><h3>{item.title}</h3><p>{item.caption}</p>
            {item.url ? <small><a className={s.visualCredit} href={item.url} target="_blank" rel="noreferrer">{item.credit}</a></small> : <small>{item.credit}</small>}
          </figcaption>
        </figure>)}
      </div>}
    </section>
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
          <a href={src} target="_blank" rel="noreferrer" aria-label={"화면 크게 보기 · " + screen.title + " (새 창)"}>
            <Image src={src} alt={screen.alt} width={screen.width} height={screen.height} sizes="(max-width: 760px) 90vw, 760px" />
            <span>화면 크게 보기 <i aria-hidden="true">↗</i></span>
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
