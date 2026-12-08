"use client";
import {useState} from "react";
import Link from "next/link";
import s from "./portfolio.module.css";
type Entry = {slug:string,title:string,subtitle:string,category:string,period:string};
export default function Archive({entries}:{entries:Entry[]}) {
  const [selected,setSelected]=useState("전체");
  const categories=["전체",...new Set(entries.map(p=>p.category))];
  const visible=selected==="전체"?entries:entries.filter(p=>p.category===selected);
  return <><div className={s.filters} aria-label="프로젝트 분야">{categories.map(c=><button key={c} type="button" aria-pressed={c===selected} onClick={()=>setSelected(c)}>{c}</button>)}</div>
  <p className={s.count} aria-live="polite">{visible.length}개 사례</p><div className={s.rows}>{visible.map(p=><Link key={p.slug} href={"/portfolio/projects/"+p.slug} className={s.row}><small>{p.period}</small><div><h3>{p.title}</h3><p>{p.subtitle}</p></div><span>{p.category}</span><b aria-hidden="true">↗</b></Link>)}</div></>;
}
