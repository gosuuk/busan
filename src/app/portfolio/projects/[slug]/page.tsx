import Link from "next/link";
import Image from "next/image";
import {notFound} from "next/navigation";
import {base,live,media,meta,pathFor,projects} from "../../data";
import s from "../../portfolio.module.css";
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return projects.map(p=>({slug:p.slug}));}
export async function generateMetadata({params}:Props){const {slug}=await params;const p=projects.find(x=>x.slug===slug);if(!p)return {};return meta(p.title+" | 박성욱 포트폴리오",p.summary,live+"/projects/"+slug);}
const galleries:Record<string,[string,string,number,number][]>={
  "wellness-festa":[["incheon-booking-site","2026 행사 예약 웹 화면",1190,625],["incheon-ganghwa","강화 권역 야외 클래스 현장",463,309]],
  "balance-fitter":[["balance-recommendation","스쿼트를 선택한 뒤 이어서 할 운동을 추천하는 앱 화면",654,1600]],
  "k-lingo":[["klingo-roleplay","롤플레이 학습 화면 · App Store",737,1600],["klingo-listening","듣기 학습 화면 · App Store",737,1600]]};
export default async function Case({params}:Props){const {slug}=await params;const index=projects.findIndex(p=>p.slug===slug);if(index<0)notFound();const p=projects[index];const next=projects[(index+1)%projects.length];
return <main id="content"><div className={s.caseHead}><div className={s.frame}><Link href={base+"#projects"}>← 전체 프로젝트</Link><p className={s.byline}>{p.category} <span>/</span> {p.period}</p><h1>{p.title}</h1><h2>{p.subtitle}</h2><p className={s.lead}>{p.summary}</p></div></div>
<div className={s.caseGrid}><aside><h2>프로젝트 정보</h2><small>소속·협업</small><p>{p.org}</p><small>담당 범위</small><p>{p.role}</p><small>기술</small><p>{p.stack.join(" · ")}</p>{p.links.map(l=><a className={s.source} href={l.url} key={l.url}>{l.label} ↗</a>)}</aside>
<article><h2>어떤 문제였나</h2><p>{p.brief}</p><ol className={s.flow}>{p.flow.map(f=><li key={f}>{f}</li>)}</ol>{p.sections.map(sec=><section key={sec.title}><h3>{sec.title}</h3><p>{sec.body}</p></section>)}{galleries[slug]&&<div className={s.gallery}>{galleries[slug].map(([file,label,width,height])=><figure key={file}><a href={media+file+".webp"} aria-label={label+" 원본 보기"}><Image src={media+file+".webp"} alt={label} width={width} height={height}/></a><figcaption>{label}</figcaption></figure>)}</div>}<section className={s.result}><h3>운영 결과</h3><p>{p.result}</p><small>{p.evidence}</small></section><Link className={s.next} href={pathFor(next.slug)}>다음 사례 · {next.title} ↗</Link></article></div></main>}
