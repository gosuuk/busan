import Link from "next/link";
import {base,pdf} from "./data";
import s from "./portfolio.module.css";

export default function Layout({children}:{children: React.ReactNode}) {
  return <div className={s.site} id="top"><a className={s.skip} href="#content">본문 바로가기</a>
    <header className={s.bar}><div className={s.inner}><Link href={base} className={s.brand}><i aria-hidden="true">w.</i>박성욱</Link>
    <nav aria-label="주 메뉴"><Link href={base+"#projects"}>프로젝트</Link><Link href={base+"#experience"}>경력</Link><a className={s.download} href={pdf} download="박성욱_이력서.pdf">이력서 PDF ↓</a></nav></div></header>
    {children}<footer className={s.footer}><div className={s.inner}><strong>박성욱 · 풀스택 개발자</strong><a href="#top">맨 위로 ↑</a></div></footer></div>;
}
