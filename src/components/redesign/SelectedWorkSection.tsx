"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CASE_STUDIES, type ServiceDiscipline } from "@/data/caseStudies";

type FilterKey = "All" | "Technology" | "Marketing" | "Branding" | "AI";

const FILTERS: FilterKey[] = ["All", "Technology", "Marketing", "Branding", "AI"];

const FILTER_MAP: Record<Exclude<FilterKey, "All">, ServiceDiscipline> = {
  Technology: "Web Development",
  Marketing: "Digital Marketing",
  Branding: "Branding & UI/UX",
  AI: "AI & Automation",
};

export default function SelectedWorkSection() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("All");

  const filtered = useMemo(() => {
    if (activeFilter === "All") return CASE_STUDIES;
    const tag = FILTER_MAP[activeFilter];
    return CASE_STUDIES.filter((cs) => cs.serviceTags.includes(tag));
  }, [activeFilter]);

  return (
    <section
      id="work"
      className="relative w-full py-24 sm:py-32 lg:py-40 bg-[var(--bg-color)] text-[var(--text-main)]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header + Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 sm:mb-20">
          <div>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#6845FF] dark:text-[#C8BBFF]">
              Selected Work
            </span>
            <h2 className="font-studio font-normal text-[40px] sm:text-[58px] lg:text-[68px] leading-[1.0] tracking-[-0.04em] mt-3">
              Work that <em className="font-editorial text-[1.08em]">moves</em>
              <br />
              businesses.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter projects">
            {FILTERS.map((f) => {
              const active = f === activeFilter;
              return (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(f)}
                  className={`font-mono-tech text-[11px] uppercase tracking-[0.08em] px-4 py-2.5 rounded-full border transition-all cursor-pointer min-h-[40px] ${
                    active
                      ? "bg-[#101014] dark:bg-[#F7F7FA] text-[#F7F7FA] dark:text-[#101014] border-transparent"
                      : "bg-transparent border-[var(--border-color)] text-[var(--text-muted)] hover:border-[#6845FF] hover:text-[var(--text-main)]"
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {filtered.map((project, idx) => {
            const isWide = idx % 3 === 0 && filtered.length >= 3;
            return (
              <article
                key={project.id}
                className={`group flex flex-col ${isWide ? "md:col-span-2" : ""}`}
              >
                <a
                  href={project.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`relative block w-full overflow-hidden rounded-[28px] sm:rounded-[36px] bg-[var(--surface-alt)] border border-[var(--border-color)] ${
                    isWide ? "aspect-[16/9] sm:aspect-[21/10]" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={project.image}
                    alt={`${project.title} project showcase`}
                    fill
                    sizes={isWide ? "(max-width: 768px) 100vw, 1360px" : "(max-width: 768px) 100vw, 660px"}
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                  <div className="absolute top-4 right-4 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/90 text-[#101014] shadow-sm opacity-90 group-hover:bg-[#6845FF] group-hover:text-white transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </a>

                <div className="mt-5 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1.5 max-w-[600px]">
                    <div className="flex flex-wrap items-center gap-2 font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                      <span>{project.number}</span>
                      <span>·</span>
                      <span>{project.category}</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-[var(--text-main)]">
                      {project.title}
                    </h3>
                    <p className="text-[14.5px] sm:text-[15.5px] text-[var(--text-muted)] leading-relaxed">
                      {project.desc}
                    </p>
                  </div>

                  <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 shrink-0 pt-1">
                    {project.serviceTags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-tech text-[10px] uppercase tracking-[0.06em] px-3 py-1 rounded-full border border-[var(--border-color)] text-[var(--text-muted)] whitespace-nowrap"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-14 flex justify-center">
          <Link
            href="/case-studies"
            className="group inline-flex items-center gap-2 h-[48px] px-7 rounded-full border border-[var(--border-color)] text-sm font-medium text-[var(--text-main)] hover:bg-[#101014] hover:text-white dark:hover:bg-[#F7F7FA] dark:hover:text-[#101014] transition-colors"
          >
            <span>View all case studies</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
