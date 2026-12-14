import type { Metadata } from "next";
import field from "./content/field.json";
import platforms from "./content/platforms.json";
import more from "./content/more.json";
export { default as profile } from "./content/profile.json";

import caseVisualData from "./content/case-visuals.json";
import wellness from "./content/wellness.json";

type VisualAsset = { file: string; width: number; height: number; };
type CaseVisual = {
  title: string;
  problem: string;
  solution: string;
  check: string;
  steps: string[];
  diagram: VisualAsset;
  images: (VisualAsset & { title: string; caption: string; credit: string; url: string | null })[];
};
export const caseVisuals: Readonly<Record<string, CaseVisual>> = caseVisualData;

export const projects = [wellness[0], ...field, ...platforms, ...more, wellness[1]];
export const wellnessHub = "wellness-dive";
export const wellnessModules = [
  { slug: "wellness-festa", label: "티켓 예약", detail: "인천 웰니스 페스타 적용 사례" },
  { slug: "think-move", label: "북클럽", detail: "시즌 참가권과 회차별 출석" },
  { slug: "wellness-shop", label: "쇼핑몰", detail: "상품 결제와 옵션 재고" },
  { slug: "wellness-admin", label: "통합 어드민", detail: "예약·출석·주문 운영" },
];
export type Project = typeof projects[number];
export const base = "/portfolio";
export const live = "https://busan-flax.vercel.app" + base;
export const media = base + "/media/";
export const pdf = base + "/seonguk-resume.pdf";
export const resume = base + "/seonguk-cv.pdf";
export const pathFor = (slug: string) => base + "/projects/" + slug;

export function meta(title: string, description: string, url: string): Metadata {
  return {title: {absolute: title}, description, authors: [{name:"박성욱"}],
    alternates: {canonical:url}, openGraph: {title,description,url,siteName:"박성욱 포트폴리오",locale:"ko_KR",images:[live+"/media/journal-cover.webp"]},
    twitter:{card:"summary_large_image",title,description,images:[live+"/media/journal-cover.webp"]}};
}
