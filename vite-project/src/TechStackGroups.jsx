import { Database, BrainCircuit } from "lucide-react";

// Labeled groups of tech-stack pills, using the same card + badge styling
// the former Enterprise Systems / Engineering & Intelligence sections used.
const groups = [
  {
    title: "Enterprise Core",
    icon: Database,
    items: [
      "SAP S/4HANA",
      "ABAP RAP",
      "CDS Views",
      "AMDP / SQLScript",
      "SAP BTP",
      "CAP Java",
      "SAP Cloud Integration",
    ],
  },
  {
    title: "Cloud & Applied AI",
    icon: BrainCircuit,
    items: [
      "Python",
      "FastAPI",
      "BTP Cloud Foundry",
      "GCP BigQuery",
      "Cloud Run",
      "Gemini",
      "Supabase pgvector",
      "Cloudflare",
      "Trivy CI",
    ],
  },
];

export default function TechStackGroups() {
  return (
    <div
      style={{
        backgroundColor: "var(--card-bg)",
        borderColor: "var(--card-border)",
      }}
      className="w-full border rounded-xl sm:rounded-2xl p-2.5 sm:p-4 md:p-5 md-short:p-3 backdrop-blur-sm shadow-xl flex flex-col gap-2 sm:gap-3 md-short:gap-2"
    >
      {groups.map((group) => {
        const Icon = group.icon;
        return (
          <div
            key={group.title}
            style={{
              backgroundColor: "var(--card-bg)",
              borderColor: "var(--card-border)",
            }}
            className="border rounded-lg sm:rounded-xl p-2.5 sm:p-3 md:px-4 md:py-3 md-short:py-2 flex flex-col md:flex-row md:items-center justify-between gap-2 sm:gap-3 text-left transition-colors hover:border-neutral-400/40"
          >
            {/* Group Label */}
            <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
              <div
                style={{
                  backgroundColor: "var(--card-bg)",
                  borderColor: "var(--card-border)",
                }}
                className="p-1.5 sm:p-2 rounded-lg border flex items-center justify-center"
              >
                <Icon className="w-4 h-4 sm:w-4.5 sm:h-4.5 opacity-80" aria-hidden="true" />
              </div>
              <h4 className="m-0 text-xs sm:text-sm uppercase font-bold tracking-wider">
                {group.title}
              </h4>
            </div>

            {/* Badges */}
            <ul className="list-none m-0 p-0 flex flex-wrap items-center md:justify-end gap-1.5 sm:gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  style={{
                    backgroundColor: "var(--card-bg)",
                    borderColor: "var(--card-border)",
                  }}
                  className="px-2.5 sm:px-3 py-1 sm:py-1.5 md-short:py-1 rounded-lg border text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold whitespace-nowrap"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
