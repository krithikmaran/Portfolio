import { useState } from "react";
import { DatabaseZap, FileCheck2, Globe, Building2, User, Archive, ChevronDown } from "lucide-react";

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
];

const scopeIcons = { Enterprise: Building2, Personal: User };

const archived = {
  title: "Self-Hosted OCI ARM64 Kubernetes Cluster",
  tags: ["Kubernetes", "OCI ARM64", "MetalLB", "Nginx"],
  summary:
    "Multi-node ARM64 Kubernetes cluster on Oracle Cloud, with bare-metal load balancing through MetalLB and Nginx ingress handling routing and TLS termination for hosted services.",
  status: "Decommissioned following Oracle Cloud (OCI) Free Tier resource policy revisions.",
};

function ArchivedProject() {
  const [open, setOpen] = useState(false);
  const detailsId = "archived-project-details";
  return (
    <div
      style={{
        backgroundColor: "var(--card-bg)",
        borderColor: "var(--card-border)",
      }}
      className="relative w-full mt-2.5 sm:mt-3 md-xshort:mt-2 border rounded-lg sm:rounded-xl backdrop-blur-sm"
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={detailsId}
        className="w-full flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3 px-3 sm:px-4 py-2 md-xshort:py-1.5 text-left cursor-pointer opacity-80 hover:opacity-100 transition-opacity"
      >
        <span className="flex items-center gap-2 min-w-0 w-full sm:w-auto">
          <span
            style={{
              color: "var(--text-muted)",
              borderColor: "var(--card-border)",
            }}
            className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[9px] sm:text-[10px] font-mono font-bold tracking-wider uppercase"
          >
            <Archive className="w-2.5 h-2.5 opacity-75" aria-hidden="true" />
            Archived
          </span>
          <span className="flex-1 min-w-0 text-[10px] sm:text-xs font-black tracking-wider uppercase leading-snug">
            {archived.title}
          </span>
          <ChevronDown
            className={`sm:hidden shrink-0 w-4 h-4 opacity-60 transition-transform ${open ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </span>
        <span className="flex items-center gap-2 sm:ml-auto">
          <span className="flex flex-wrap gap-1">
            {archived.tags.map((tag) => (
              <span
                key={tag}
                style={{ borderColor: "var(--card-border)", color: "var(--text-muted)" }}
                className="px-2 py-0.5 rounded-full border text-[9px] sm:text-[10px] font-medium tracking-wide uppercase"
              >
                {tag}
              </span>
            ))}
          </span>
          <ChevronDown
            className={`hidden sm:block shrink-0 w-4 h-4 opacity-60 transition-transform ${open ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </span>
      </button>
      <div
        id={detailsId}
        hidden={!open}
        style={{
          borderColor: "var(--card-border)",
          backgroundColor: "var(--bg-main)",
          backgroundImage: "linear-gradient(var(--card-bg), var(--card-bg))",
        }}
        className="border-t mx-3 sm:mx-4 py-2 text-left md-short:absolute md-short:bottom-full md-short:inset-x-0 md-short:mx-0 md-short:mb-1.5 md-short:px-4 md-short:border md-short:rounded-xl md-short:shadow-xl md-short:z-20"
      >
        <p
          style={{ color: "var(--text-muted)" }}
          className="text-[10px] sm:text-xs font-light italic leading-relaxed md-short:leading-snug"
        >
          {archived.summary}
        </p>
        <p
          style={{ color: "var(--text-muted)" }}
          className="mt-1 text-[9px] sm:text-[10px] font-mono tracking-wide uppercase opacity-75"
        >
          {archived.status}
        </p>
      </div>
    </div>
  );
}

export default function SelectedArchitecture() {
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
        className="w-full border rounded-xl sm:rounded-2xl p-3 sm:p-5 md:p-6 md-short:p-2 backdrop-blur-sm shadow-xl flex flex-col md:flex-row items-stretch justify-between gap-2.5 sm:gap-3 md:gap-4 relative"
      >
        {projects.map((project) => {
          const Icon = project.icon;
          const ScopeIcon = scopeIcons[project.scope];
          return (
            <article key={project.title} className="flex-1 flex flex-col">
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
                  {[
                    ["Problem", project.problem],
                    ["Architecture", project.architecture],
                    ["Impact", project.impact],
                  ].map(([label, text]) => (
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

      <ArchivedProject />
    </div>
  );
}
