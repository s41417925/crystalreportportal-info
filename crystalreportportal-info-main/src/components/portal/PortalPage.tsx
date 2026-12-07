import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { modules, repo, decisions } from "./content";
import { FlowChart } from "./FlowChart";
import { Reveal } from "./Reveal";

const pad = (i: number) => String(i + 1).padStart(2, "0");

export function PortalPage() {
  const [active, setActive] = useState("top");

  // Scroll-spy: the section crossing the upper third of the screen is the active one.
  useEffect(() => {
    const targets = ["top", ...modules.map((m) => m.id), "decisions"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <noscript>
        <style>{`.reveal,.flow-item{opacity:1!important;transform:none!important}`}</style>
      </noscript>

      <section id="top" aria-labelledby="hero-title" className="mx-auto max-w-6xl px-6 pt-24 pb-20 md:pt-36 md:pb-32">
        <Reveal as="h1" className="text-[clamp(2.25rem,7.2vw,5.5rem)] leading-[1.05] font-black tracking-tight">
          <span id="hero-title">
            Crystal
            <wbr />
            <span className="text-primary">Report</span>
            <wbr />
            Portal
          </span>
        </Reveal>
        <Reveal as="p" delay={100} className="mt-8 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
          將既有 Crystal Reports 報表整合至獨立網頁平台，讓僅需使用報表的人員不必進入複雜的 ERP 系統，即可依授權瀏覽、執行與匯出報表。透過角色權限、報表審核與共用參數，簡化使用及維護流程。
        </Reveal>
        <Reveal className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm text-muted-foreground">
          <span>企業需求・三人協作</span><span>核心負責：RBAC 權限控管</span>
          <span>Angular · ASP.NET Core · C# · Crystal Reports</span>
        </Reveal>
        <Reveal delay={200} className="mt-12">
          <a
            href="#rbac"
            className="group inline-flex items-center gap-3 text-sm font-medium text-foreground transition-colors hover:text-primary"
          >
            <span className="grid size-10 place-items-center rounded-full border border-border transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
              <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </span>
            從核心功能開始
          </a>
        </Reveal>
      </section>

      <div className="mx-auto grid max-w-6xl gap-x-16 px-6 lg:grid-cols-[13rem_minmax(0,1fr)]">
        <nav aria-label="章節導覽" className="hidden lg:block">
          <ol className="sticky top-12 flex flex-col gap-1 border-t border-border pt-8">
            {modules.map((m, i) => {
              const current = m.id === active;
              return (
                <li key={m.id}>
                  <a
                    href={`#${m.id}`}
                    aria-current={current ? "true" : undefined}
                    className={`group flex items-center gap-3 py-2 text-sm transition-colors duration-300 ${
                      current ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <span className={`font-mono text-xs ${current ? "text-primary" : ""}`}>{pad(i)}</span>
                    <span
                      aria-hidden
                      className={`h-px transition-all duration-500 ease-out ${
                        current ? "w-8 bg-primary" : "w-3 bg-border group-hover:w-5 group-hover:bg-foreground/40"
                      }`}
                    />
                    <span className={current ? "font-medium" : ""}>{m.nav}</span>
                  </a>
                </li>
              );
            })}
            <li><a href="#decisions" aria-current={active === "decisions" ? "true" : undefined} className={`flex items-center gap-3 py-2 text-sm ${active === "decisions" ? "text-foreground font-medium" : "text-muted-foreground hover:text-foreground"}`}><span className="font-mono text-xs">07</span><span className="h-px w-3 bg-border" aria-hidden />需求與設計</a></li>
          </ol>
        </nav>

        <main className="min-w-0">
          {modules.map((m, i) => {
            const Icon = m.icon;
            return (
              <section
                key={m.id}
                id={m.id}
                aria-labelledby={`${m.id}-title`}
                className="border-t border-border py-16 md:py-24"
              >
                <Reveal>
                  <p className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
                    <span className="text-primary">{pad(i)}</span>
                    <span aria-hidden className="h-px w-8 bg-border" />
                    <Icon aria-hidden className="size-4" strokeWidth={1.75} />
                    <span className="font-sans">{m.nav}</span>
                    {m.badge && (
                      <span className="ml-1 rounded-full bg-warn-soft px-2.5 py-0.5 font-sans text-[11px] font-bold text-foreground">
                        {m.badge}
                      </span>
                    )}
                  </p>
                  <h2 id={`${m.id}-title`} className="mt-5 text-2xl leading-snug font-bold tracking-tight text-balance md:text-[2rem]">
                    {m.title}
                  </h2>
                </Reveal>

                <ul className={`mt-10 grid gap-x-8 sm:grid-cols-2 ${m.points.length % 3 === 0 ? "lg:grid-cols-3" : ""}`}>
                  {m.points.map((point, j) => (
                    <Reveal as="li" key={point} delay={j * 80} className="group relative border-t border-border pt-4 pb-7">
                      <span
                        aria-hidden
                        className="absolute inset-x-0 -top-px h-px origin-left scale-x-0 bg-primary transition-transform duration-500 ease-out group-hover:scale-x-100"
                      />
                      <span className="font-mono text-[11px] text-muted-foreground transition-colors duration-300 group-hover:text-primary">
                        {pad(j)}
                      </span>
                      <p className="mt-2 text-[15px] leading-relaxed">{point}</p>
                    </Reveal>
                  ))}
                </ul>

                <FlowChart label={m.flowLabel} lanes={m.lanes} note={m.note} showLegend={i === 0} />
              </section>
            );
          })}

          <section id="decisions" aria-labelledby="decisions-title" className="border-t border-border py-16 md:py-24">
            <Reveal><p className="font-mono text-xs text-muted-foreground"><span className="text-primary">07</span> · 需求與設計</p><h2 id="decisions-title" className="mt-5 text-2xl font-bold tracking-tight md:text-[2rem]">需求與設計價值</h2><p className="mt-4 text-sm text-muted-foreground">依團隊系統功能整理的需求與對應設計。</p></Reveal>
            <div className="mt-8 grid gap-x-8 sm:grid-cols-2">{decisions.map((d, i) => <Reveal key={d.problem} delay={i * 80} className="border-t border-border py-5"><p className="text-xs text-muted-foreground">{d.problem}</p><h3 className="mt-2 font-medium">{d.solution}</h3><p className="mt-2 text-sm text-muted-foreground">{d.value}</p></Reveal>)}</div>
          </section>
          <section aria-labelledby="repo-title" className="border-t border-border py-16 md:py-24">
            <Reveal>
              <p className="font-mono text-xs text-muted-foreground">Source · GitHub</p>
              <h2 id="repo-title" className="mt-5 text-2xl leading-snug font-bold tracking-tight md:text-[2rem]">
                專案原始碼
              </h2>
              <a
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-8 flex items-center justify-between gap-4 rounded-xl border border-border px-5 py-5 transition-colors duration-300 hover:border-primary md:px-7"
              >
                <span className="flex min-w-0 items-center gap-4">
                  <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className="size-6 shrink-0">
                    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
                  </svg>
                  <span className="min-w-0">
                    <span className="block truncate text-[15px] font-medium transition-colors duration-300 group-hover:text-primary">
                      {repo.label}
                    </span>
                    <span className="mt-0.5 block text-sm text-muted-foreground">在 GitHub 上瀏覽原始碼</span>
                  </span>
                </span>
                <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
              </a>
            </Reveal>
          </section>
        </main>
      </div>
    </div>
  );
}
