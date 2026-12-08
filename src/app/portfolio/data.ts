import type { Metadata } from "next";
import field from "./content/field.json";
import platforms from "./content/platforms.json";
import more from "./content/more.json";
export { default as profile } from "./content/profile.json";

export const projects = [...field, ...platforms, ...more];
export type Project = typeof projects[number];
export const base = "/portfolio";
export const live = "https://busan-flax.vercel.app" + base;
export const media = base + "/media/";
export const pdf = base + "/seonguk-resume.pdf";
export const pathFor = (slug: string) => base + "/projects/" + slug;

export function meta(title: string, description: string, url: string): Metadata {
  return {title: {absolute: title}, description, authors: [{name:"박성욱"}],
    alternates: {canonical:url}, openGraph: {title,description,url,siteName:"박성욱 포트폴리오",locale:"ko_KR",images:[live+"/media/incheon-wavehall.webp"]},
    twitter:{card:"summary_large_image",title,description,images:[live+"/media/incheon-wavehall.webp"]}};
}
