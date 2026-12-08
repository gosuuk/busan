import type { Metadata } from "next";

import styles from "./portfolio.module.css";

const title = "박성욱 | 풀스택 개발자 포트폴리오";
const description =
  "박성욱입니다. NestJS, React, React Native로 사내 정산, 행사 예약, 수업 운영에 필요한 웹·앱을 개발합니다.";
const portfolioUrl = "https://busan-flax.vercel.app/portfolio";
const resumePath = "/portfolio/seonguk-resume.pdf";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  authors: [{ name: "박성욱" }],
  alternates: { canonical: portfolioUrl },
  openGraph: {
    title,
    description,
    url: portfolioUrl,
    siteName: "박성욱 포트폴리오",
    type: "website",
    locale: "ko_KR",
  },
  twitter: { card: "summary", title, description },
};

const bookingSteps = ["사전예약", "대기 승급", "참석 확정", "QR 체크인"];

const roles = [
  {
    name: "휴먼밸런스",
    team: "R&D센터 연구원",
    period: "2026.01 – 현재",
    body: "사내 유일 개발자로 ERP, 행사 운영 플랫폼, 운동 앱의 요구사항을 정리하고 설계·구현·배포·운영을 담당합니다.",
  },
  {
    name: "에버스톤",
    team: "솔루션 개발팀 대리",
    period: "2023.12 – 2025.12",
    body: "NestJS API와 React 관리자 웹을 개선하고 React Native 앱을 배포했습니다. 게임 운영 도구, Shopify 연동, AI 콘텐츠 파이프라인을 개발했습니다.",
  },
  {
    name: "제주특별자치도청",
    team: "빅데이터팀 인턴",
    period: "2022.09 – 2023.02",
    body: "농산물 가격 예측 시스템을 개발하고 CCTV·전기차 충전소 입지 선정을 위해 공공데이터를 분석했습니다.",
  },
];

const stack = [
  { area: "Backend", tools: "TypeScript · NestJS · REST · GraphQL" },
  { area: "Web & Mobile", tools: "React · Next.js · React Native · Expo" },
  { area: "Data & Infra", tools: "PostgreSQL · MySQL · Redis · AWS · Docker · GitHub Actions" },
];

export default function PortfolioPage() {
  return (
    <div className={styles.portfolio} id="top">
      <a href="#portfolio-main" className={styles.skipLink}>
        본문 바로가기
      </a>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <a className={styles.wordmark} href="#top" aria-label="박성욱 포트폴리오 맨 위">
            <span className={styles.wordmarkMark} aria-hidden="true" />
            박성욱
          </a>
          <nav className={styles.nav} aria-label="포트폴리오">
            <a href="#projects">프로젝트</a>
            <a href="#experience">경력</a>
            <a className={styles.navDownload} href={resumePath} download="박성욱_이력서.pdf">
              이력서 PDF
            </a>
          </nav>
        </div>
      </header>

      <main id="portfolio-main">
        <section className={styles.hero} aria-labelledby="portfolio-title">
          <div className={styles.frame}>
            <div className={styles.heroGrid}>
              <div className={styles.heroIntro}>
                <p className={styles.eyebrow}><span aria-hidden="true" /> 풀스택 개발자</p>
                <h1 id="portfolio-title">박성욱</h1>
                <p className={styles.headline}>현장 운영에 필요한<br />웹·앱을 설계하고 배포합니다</p>
                <p className={styles.intro}>
                  예약과 체크인, 사내 정산, 운동 수업을 운영하는 제품을 만들었습니다.
                  요구사항 정의와 DB·API 설계부터 배포 이후 현장 개선까지 맡습니다.
                </p>
                <div className={styles.actions}>
                  <a href="#projects" className={styles.primaryButton}>대표 프로젝트</a>
                  <a href={resumePath} download="박성욱_이력서.pdf" className={styles.secondaryButton}>
                    PDF 다운로드
                  </a>
                </div>
              </div>

              <figure className={styles.feature} aria-labelledby="feature-title">
                <div className={styles.featureMeta}>
                  <figcaption id="feature-title">인천 웰니스 페스타</figcaption>
                  <span>2026</span>
                </div>
                <div className={styles.featureMetric}>
                  <span>최종 클래스 실참여</span>
                  <strong>1,404<span>명</span></strong>
                </div>
                <div className={styles.flow}>
                  <p>예약·현장 운영 흐름</p>
                  <ol>
                    {bookingSteps.map((step) => (
                      <li key={step}><span aria-hidden="true" />{step}</li>
                    ))}
                  </ol>
                </div>
                <a className={styles.featureLink} href="#wellness">예약·체크인 사례 보기</a>
              </figure>
            </div>
          </div>
        </section>

        <section className={styles.work} id="projects" aria-labelledby="projects-title">
          <div className={styles.frame}>
            <div className={styles.sectionHeading}>
              <h2 id="projects-title">대표 프로젝트</h2>
            </div>

            <article className={styles.leadCase} id="wellness" aria-labelledby="wellness-title">
              <div className={styles.leadIntro}>
                <p className={styles.caseMeta}>2026 · 1인 풀스택 기획·개발·배포</p>
                <h3 id="wellness-title">인천 웰니스 페스타</h3>
                <p className={styles.caseSubtitle}>무료 행사 예약과 현장 체크인</p>
                <p className={styles.caseBody}>
                  예약자 취소가 생기면 대기자에게 순서대로 좌석을 배정하고,
                  참석확정과 QR 체크인을 하나의 운영 콘솔에 연결했습니다.
                </p>
                <a className={styles.textLink} href="https://wellness-dive.com/">웰니스다이브 서비스</a>
              </div>
              <div className={styles.leadResults}>
                <dl className={styles.eventStats}>
                  <div><dt>사전예약</dt><dd>1,450<span>건</span></dd></div>
                  <div><dt>현장 참여</dt><dd>140<span>명</span></dd></div>
                </dl>
                <p>
                  설문 응답자 <strong>612명 중 593명</strong>이 예약·QR 체크인
                  편의성을 긍정적으로 평가했습니다.
                </p>
                <p className={styles.caseTech}>React · TypeScript · NestJS · QR</p>
              </div>
            </article>

            <div className={styles.caseGrid}>
              <article className={styles.caseCard} aria-labelledby="erp-title">
                <p className={styles.caseMeta}>2026 · 풀스택 단독 개발</p>
                <h3 id="erp-title">휴먼밸런스 ERP</h3>
                <p className={styles.caseSubtitle}>PT 수업 기록과 월 정산</p>
                <div className={styles.caseOutcome}>
                  <span>본부 월 정산 내역 확인 시간</span>
                  <strong>3일 → 30분</strong>
                </div>
                <p className={styles.caseBody}>
                  종이 수업 기록을 데이터화하고, 근무표와 PT 계약시간을 대조해
                  인센티브와 급여를 계산했습니다. 본부는 Excel 정산표에서 결과를 검토합니다.
                </p>
                <p className={styles.caseTech}>직원용 PWA · 관리자 웹 · DB·API</p>
              </article>

              <article className={styles.caseCard} aria-labelledby="balance-title">
                <p className={styles.caseMeta}>2026.01 – 현재 · 앱·웹 개발 및 운영</p>
                <h3 id="balance-title">밸런스피터</h3>
                <p className={styles.caseSubtitle}>운동 시퀀스 추천과 그룹 수업</p>
                <div className={styles.caseOutcome}>
                  <span>앱 고도화</span>
                  <strong>v2.5.0 → v2.6.4</strong>
                </div>
                <p className={styles.caseBody}>
                  최대 16개 존의 서킷 빌더와 템포 설정을 구현했습니다.
                  강사 피드백을 반영해 오프라인 재생을 개선하고 OTA 업데이트를 도입했습니다.
                </p>
                <a className={styles.textLink} href="https://balancefitter.com/">밸런스피터 서비스</a>
              </article>
            </div>
          </div>
        </section>

        <section className={styles.experience} id="experience" aria-labelledby="experience-title">
          <div className={styles.frame}>
            <div className={styles.experienceGrid}>
              <div>
                <div className={styles.sectionHeading}><h2 id="experience-title">경력</h2></div>
                <ol className={styles.roleList}>
                  {roles.map((role) => (
                    <li key={role.name}>
                      <p className={styles.rolePeriod}>{role.period}</p>
                      <h3>{role.name}</h3>
                      <p className={styles.roleTeam}>{role.team}</p>
                      <p className={styles.roleBody}>{role.body}</p>
                    </li>
                  ))}
                </ol>
              </div>
              <aside className={styles.skills} aria-labelledby="skills-title">
                <h2 id="skills-title">기술 스택</h2>
                <dl>
                  {stack.map((item) => (
                    <div key={item.area}>
                      <dt>{item.area}</dt>
                      <dd>{item.tools}</dd>
                    </div>
                  ))}
                </dl>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <p><strong>박성욱</strong><span>Full-stack Developer</span></p>
          <a href={resumePath} download="박성욱_이력서.pdf" className={styles.footerDownload}>
            이력서 PDF 다운로드
          </a>
        </div>
      </footer>
    </div>
  );
}
