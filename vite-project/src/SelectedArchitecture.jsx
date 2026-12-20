import { useEffect, useRef, useState } from "react";
import { DatabaseZap, FileCheck2, Globe, Server, Building2, User, Archive } from "lucide-react";

const projects = [
  {
    title: "RAG-Powered Legacy Data Migration",
    scope: "Enterprise",
    icon: DatabaseZap,
    tags: ["BigQuery Vector Search", "Gemini", "SAP SD/MM"],
    problem:
      "Unstructured legacy pricing records required weeks of manual classification before loading into S/4HANA.",
    architecture:
      "GCP BigQuery Vector Search + Gemini RAG pipeline semantically mapping and transforming records into SAP SD/MM schemas.",
    impact: "Reduced migration cycles from weeks to under 4 hours.",
  },
  {
    title: "Inline PDF Sanitization Microservice",
    scope: "Enterprise",
    icon: FileCheck2,
    tags: ["SAP BTP", "CAP Java", "Apache PDFBox", "Cloud Integration"],
    problem:
      "Malformed upstream PDF headers and trailers caused downstream S/4HANA document-merge failures.",
    architecture:
      "SAP BTP (CAP Java + Apache PDFBox) microservice wired through SAP Cloud Integration to validate and repair payloads in transit.",
    impact: "Eliminated downstream merge failures without modifying legacy upstream emitters.",
  },
  {
    title: "Edge Portfolio & Serverless RAG Stack",
    scope: "Personal",
    icon: Globe,
    tags: ["Cloudflare Pages", "GitHub Actions", "Trivy", "FastAPI", "Supabase pgvector", "Gemini", "Cloud Run"],
    problem:
      "Ship a personal site and AI backend with production-grade delivery and security, without always-on servers.",
    architecture:
      "React + Vite on Cloudflare Pages, deployed by GitHub Actions with Trivy SAST/SCA scanning; FastAPI + Supabase pgvector + Gemini RAG backend on Google Cloud Run.",
    impact: "Every change is linted, tested and security-scanned before it reaches the edge.",
  },
  {
    title: "Self-Hosted OCI ARM64 Kubernetes Cluster",
    scope: "Archived",
    icon: Server,
    tags: ["Kubernetes", "OCI ARM64", "MetalLB", "Nginx"],
    details: [
      [
        "Architecture",
        "Multi-node ARM64 Kubernetes cluster on Oracle Cloud, with bare-metal load balancing through MetalLB and Nginx ingress handling routing and TLS termination.",
      ],
      ["Status", "Decommissioned following Oracle Cloud (OCI) Free Tier resource policy revisions."],
    ],
  },
];

const AUTO_SCROLL_MS = 4500;

const scopeIcons = { Enterprise: Building2, Personal: User, Archived: Archive };

export default function SelectedArchitecture() {
  const scrollerRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(() => projects.map((_, i) => i < 3));

  // Track which tiles are mostly in view, for the position dots.
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const cards = [...el.children];
    const io = new IntersectionObserver(
      (entries) => {
        setVisible((prev) => {
          const next = [...prev];
          for (const e of entries) next[cards.indexOf(e.target)] = e.intersectionRatio >= 0.6;
          return next;
        });
      },
      { root: el, threshold: [0, 0.6, 1] }
    );
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  // Auto-advance one tile at a time, looping back to the start.
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el || paused) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0 || el.children.length < 2) return;
      const step = el.children[1].offsetLeft - el.children[0].offsetLeft;
      const left = el.scrollLeft >= max - 4 ? 0 : Math.min(el.scrollLeft + step, max);
      el.scrollTo({ left, behavior: "smooth" });
    }, AUTO_SCROLL_MS);
    return () => clearInterval(id);
  }, [paused]);

  const scrollToCard = (i) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.children[i];
    const max = el.scrollWidth - el.clientWidth;
    el.scrollTo({ left: Math.min(card.offsetLeft - el.children[0].offsetLeft, max), behavior: "smooth" });
  };

  return (
    <div className="w-full max-w-4xl flex flex-col items-center px-2 sm:px-4 md:px-6">
      <h2 className="text-base sm:text-xl md:text-3xl md-short:text-2xl font-light tracking-[0.3em] sm:tracking-[0.4em] uppercase mb-1 sm:mb-2 md-short:mb-3 text-center">
        Selected Architecture
      </h2>
      <p
        style={{ color: "var(--text-muted)" }}
        className="text-[10px] sm:text-xs md:text-sm tracking-[0.2em] uppercase mb-3 sm:mb-4 md:mb-6 md-short:hidden font-semibold text-center max-w-xl px-2"
      >
        Enterprise Modernization & Personal Builds
      </p>

      <div
        style={{
          backgroundColor: "var(--card-bg)",
          borderColor: "var(--card-border)",
        }}
        className="w-full border rounded-xl sm:rounded-2xl p-3 sm:p-5 md:p-6 md-short:p-2 backdrop-blur-sm shadow-xl relative"
      >
        <div
          ref={scrollerRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Projects"
          tabIndex={0}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
          className="flex items-stretch gap-2.5 sm:gap-3 md:gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide rounded-lg sm:rounded-xl focus-visible:outline focus-visible:outline-1"
        >
          {projects.map((project) => {
            const Icon = project.icon;
            const ScopeIcon = scopeIcons[project.scope];
            return (
              <article
                key={project.title}
                className={`snap-start shrink-0 basis-[85%] sm:basis-[calc((100%-0.75rem)/2)] md:basis-[calc((100%-2rem)/3)] flex flex-col ${
                  project.scope === "Archived" ? "opacity-75 hover:opacity-100 transition-opacity" : ""
                }`}
              >
                <div
                  style={{
                    backgroundColor: "var(--card-bg)",
                    borderColor: "var(--card-border)",
                  }}
                  className="border rounded-lg sm:rounded-xl p-3 sm:p-4 md-short:p-3 flex flex-col h-full text-center items-center transition-colors hover:border-neutral-400/40"
                >
                  {/* Card Header: scope badge + icon */}
                  <div className="flex items-center justify-between w-full mb-2 sm:mb-3 md-short:mb-2 md-xshort:mb-1">
                    <span
                      style={{
                        color: "var(--text-muted)",
                        borderColor: "var(--card-border)",
                      }}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[9px] sm:text-[10px] font-mono font-bold tracking-wider uppercase"
                    >
                      <ScopeIcon className="w-2.5 h-2.5 opacity-75" aria-hidden="true" />
                      {project.scope}
                    </span>
                    <div
                      style={{
                        backgroundColor: "var(--card-bg)",
                        borderColor: "var(--card-border)",
                      }}
                      className="p-1 sm:p-1.5 rounded-md sm:rounded-lg border flex items-center justify-center"
                    >
                      <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 opacity-80" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xs sm:text-sm md:text-base md-xshort:text-sm font-black tracking-wider uppercase leading-snug w-full">
                    {project.title}
                  </h3>

                  {/* Tags / Pills */}
                  <div className="flex flex-wrap justify-center gap-1 sm:gap-1.5 md-xshort:gap-1 my-1.5 sm:my-2 md-xshort:my-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          backgroundColor: "var(--card-bg)",
                          borderColor: "var(--card-border)",
                        }}
                        className="px-2 py-0.5 rounded-full border text-[9px] sm:text-[10px] font-medium tracking-wide uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Problem / Architecture / Impact */}
                  <dl
                    style={{ borderColor: "var(--card-border)" }}
                    className="w-full border-t pt-2 mt-auto flex flex-col gap-1.5 sm:gap-2 md-short:gap-1 text-left"
                  >
                    {(project.details ?? [
                      ["Problem", project.problem],
                      ["Architecture", project.architecture],
                      ["Impact", project.impact],
                    ]).map(([label, text]) => (
                      <div key={label}>
                        <dt className="text-[9px] sm:text-[10px] font-bold tracking-widest uppercase">
                          {label}
                        </dt>
                        <dd
                          style={{ color: "var(--text-muted)" }}
                          className="m-0 text-[10px] sm:text-xs md-short:text-[11px] md-xshort:text-[10px] font-light italic leading-relaxed md-short:leading-snug"
                        >
                          {text}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            );
          })}
        </div>

        {/* Position dots */}
        <div className="flex justify-center gap-1.5 mt-2 sm:mt-3 md-short:mt-2">
          {projects.map((project, i) => (
            <button
              key={project.title}
              type="button"
              onClick={() => scrollToCard(i)}
              aria-label={`Show ${project.title}`}
              aria-current={visible[i] ? "true" : undefined}
              style={{ backgroundColor: visible[i] ? "var(--text-main)" : "var(--card-border)" }}
              className="h-1.5 rounded-full transition-all cursor-pointer w-1.5 aria-[current=true]:w-4"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
