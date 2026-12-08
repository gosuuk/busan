import Link from "next/link";
import { base, pathFor, projects } from "./data";
import { categories, fieldQuery, icons } from "./navigation";
import s from "./portfolio.module.css";

export default function Archive({ field }: { field?: string }) {
  const active = categories.find(c => c.id === field);
  const rows = active ? projects.filter(p => p.category === active.label) : projects;
  return <section id="projects" className={s.section}>
    <header className={s.sectionTitle}><h2>프로젝트</h2><span>{projects.length}개 문서</span></header>
    <nav className={s.tabs} aria-label="분야별 프로젝트">
      {[{ id: "", label: "전체" }, ...categories].map(c => <Link key={c.id}
        href={base + fieldQuery(c.id) + "#projects"} aria-current={c.id === (active?.id ?? "") ? "true" : undefined}>{c.label}</Link>)}
    </nav>
    <div className={s.tableHead} aria-hidden="true"><span>프로젝트명</span><span>분야</span><span>기간</span></div>
    <ul className={s.rows}>{rows.map(p => <li key={p.slug} id={"project-" + p.slug}>
      <Link href={pathFor(p.slug) + fieldQuery(active?.id)} className={s.row}>
        <div><i aria-hidden="true">{icons[p.slug]}</i><span><strong>{p.title}</strong><small>{p.subtitle}</small></span></div>
        <span className={s.tag} data-tone={categories.find(c => c.label === p.category)?.id}>{p.category}</span>
        <time>{p.period}</time>
      </Link></li>)}</ul>
  </section>;
}
