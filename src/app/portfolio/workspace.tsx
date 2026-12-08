"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { chapters, icons } from "./navigation";
import s from "./portfolio.module.css";

type Page = { title: string; slug: string };
const root = "/portfolio";

function Contents({ pages, slug }: { pages: Page[]; slug?: string }) {
  return <nav aria-label="문서 탐색" className={s.contents}>
    <p>이력서 목차</p>
    {chapters.map(c => <a key={c.id} href={root + "#" + c.id}><i>{c.icon}</i>{c.title}</a>)}
    <p>프로젝트 문서 <small>{pages.length}</small></p>
    {pages.map(p => <Link key={p.slug} href={root + "/projects/" + p.slug} aria-current={p.slug === slug ? "page" : undefined}>
      <i aria-hidden="true">{icons[p.slug]}</i>{p.title}
    </Link>)}
  </nav>;
}

export default function Workspace({ pages, children }: { pages: Page[]; children: React.ReactNode }) {
  const pathname = usePathname();
  const current = pages.find(p => pathname === root + "/projects/" + p.slug);
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => { if (menu.current) menu.current.open = false; }, [pathname]);
  return <div className={s.site} id="top">
    <a className={s.skip} href="#content">본문 바로가기</a>
    <aside className={s.rail}><Link href={root} className={s.identity}><b aria-hidden="true">박</b><span>박성욱<small>풀스택 개발자</small></span></Link>
      <Contents pages={pages} slug={current?.slug}/>
    </aside>
    <div className={s.paper}>
      <header className={s.topbar}>
        <details ref={menu} className={s.mobileMenu} onKeyDown={e => { if (e.key === "Escape" && menu.current) { menu.current.open = false; menu.current.querySelector("summary")?.focus(); } }}>
          <summary aria-label="문서 목차">☰</summary>
          <div onClick={e => { if ((e.target as HTMLElement).closest("a") && menu.current) menu.current.open = false; }}>
            <Contents pages={pages} slug={current?.slug}/>
          </div>
        </details>
        <nav className={s.crumb} aria-label="현재 위치"><Link href={root}>포트폴리오</Link><span>/</span>{current ? <><a href={root + "#projects"}>프로젝트</a><span>/</span><b>{current.title}</b></> : <b>박성욱의 이력서</b>}</nav>
        <a className={s.pdf} href={root + "/seonguk-cv.pdf"} download="박성욱_이력서.pdf">↓ 이력서 PDF</a>
      </header>
      {children}
      <footer className={s.footer}>박성욱 · 개발 포트폴리오<a href="#top">맨 위로 ↑</a></footer>
    </div>
  </div>;
}
