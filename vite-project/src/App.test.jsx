import { describe, it, expect } from "vitest";
import { render, screen, within, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

describe("App", () => {
  it("renders every portfolio section", () => {
    render(<App />);
    expect(screen.getByRole("heading", { level: 1, name: /krithik maran/i })).toBeInTheDocument();
    const headings = screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent);
    expect(headings).toEqual(["Experience", "Selected Architecture", "Education"]);
    expect(document.querySelectorAll("section")).toHaveLength(4);
  });

  it("links to the resume at a stable URL and to social profiles", () => {
    render(<App />);
    expect(screen.getByRole("link", { name: "Resume" })).toHaveAttribute("href", "/resume.pdf");
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", "https://github.com/krithikmaran");
    expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", "https://linkedin.com/in/krithikmaran");
    for (const link of screen.getAllByRole("link")) {
      expect(link).toHaveAttribute("rel", expect.stringContaining("noopener"));
    }
  });

  it("starts from the theme the pre-paint script set", () => {
    document.documentElement.setAttribute("data-theme", "light");
    render(<App />);
    expect(screen.getByRole("button", { name: /switch to dark theme/i })).toBeInTheDocument();
    expect(document.documentElement).toHaveAttribute("data-theme", "light");
  });

  it("toggles the theme and remembers the choice", async () => {
    const user = userEvent.setup();
    render(<App />);
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");

    await user.click(screen.getByRole("button", { name: /switch to light theme/i }));
    expect(document.documentElement).toHaveAttribute("data-theme", "light");
    expect(localStorage.getItem("theme")).toBe("light");

    await user.click(screen.getByRole("button", { name: /switch to dark theme/i }));
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(localStorage.getItem("theme")).toBe("dark");
  });

  it("section navigation works from the keyboard", async () => {
    const user = userEvent.setup();
    render(<App />);
    const nextButtons = screen.getAllByRole("button", { name: "Next Section" });
    expect(nextButtons).toHaveLength(3);
    const backButton = screen.getByRole("button", { name: "Back to Top" });

    nextButtons[0].focus();
    await user.keyboard("{Enter}");
    expect(Element.prototype.scrollIntoView).toHaveBeenCalledTimes(1);
    expect(Element.prototype.scrollIntoView.mock.contexts[0].id).toBe("section-1");

    backButton.focus();
    await user.keyboard(" ");
    expect(Element.prototype.scrollIntoView.mock.contexts[1].id).toBe("section-0");
  });

  it("logo is a keyboard-accessible Home button", async () => {
    const user = userEvent.setup();
    render(<App />);
    const logo = screen.getByRole("button", { name: "Home" });
    expect(logo).toContainElement(screen.getByAltText("Krithik Maran logo"));
    logo.focus();
    await user.keyboard("{Enter}");
    expect(Element.prototype.scrollIntoView.mock.contexts[0].id).toBe("section-0");
  });

  it("does not crash when localStorage is unavailable", async () => {
    const user = userEvent.setup();
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = () => {
      throw new Error("blocked");
    };
    try {
      render(<App />);
      await user.click(screen.getByRole("button", { name: /switch to light theme/i }));
      expect(document.documentElement).toHaveAttribute("data-theme", "light");
    } finally {
      Storage.prototype.setItem = original;
    }
  });
});

describe("content", () => {
  it("hero uses the new role line and subcopy", () => {
    render(<App />);
    expect(screen.getByText("Enterprise Solutions Engineer // Legacy Modernization & Applied AI")).toBeInTheDocument();
    expect(
      screen.getByText("Modernizing core ERP systems with cloud-native microservices, automated data pipelines, and applied AI.")
    ).toBeInTheDocument();
  });

  it("experience has the new title, three bullets and two labeled stack groups", () => {
    render(<App />);
    const role = screen.getByRole("heading", { level: 3, name: /enterprise solutions engineer \| it sap analyst/i });
    expect(role).toBeInTheDocument();
    const experience = role.closest("section");
    expect(within(experience).getAllByText(/^(Modernizing|Building|Automating) /)).toHaveLength(3);
    expect(within(experience).getByRole("heading", { level: 4, name: "Enterprise Core" })).toBeInTheDocument();
    expect(within(experience).getByRole("heading", { level: 4, name: "Cloud & Applied AI" })).toBeInTheDocument();
    for (const pill of ["SAP S/4HANA", "AMDP / SQLScript", "CAP Java", "FastAPI", "Supabase pgvector", "Trivy CI"]) {
      expect(within(experience).getByText(pill)).toBeInTheDocument();
    }
    expect(within(experience).queryByText(/kubernetes|oci|oracle/i)).not.toBeInTheDocument();
  });

  it("selected architecture shows three scoped cards and no decommissioned OCI project", () => {
    render(<App />);
    const section = screen.getByRole("heading", { level: 2, name: "Selected Architecture" }).closest("section");
    const cards = within(section).getAllByRole("article");
    expect(cards.map((c) => within(c).getByRole("heading", { level: 3 }).textContent)).toEqual([
      "RAG-Powered Legacy Data Migration",
      "Inline PDF Sanitization Microservice",
      "Edge Portfolio & Serverless RAG Stack",
    ]);
    expect(cards.map((c) => within(c).getByText(/^(Enterprise|Personal)$/).textContent)).toEqual([
      "Enterprise",
      "Enterprise",
      "Personal",
    ]);
    for (const card of cards) {
      for (const label of ["Problem", "Architecture", "Impact"]) {
        expect(within(card).getByText(label)).toBeInTheDocument();
      }
    }
    expect(screen.queryByText("Cloud Infrastructure Project")).not.toBeInTheDocument();
  });

  it("archived OCI project is a collapsed row below the cards that expands on click", () => {
    render(<App />);
    const section = screen.getByRole("heading", { level: 2, name: "Selected Architecture" }).closest("section");
    const toggle = within(section).getByRole("button", { name: /archived.*oci arm64 kubernetes cluster/i });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    for (const pill of ["Kubernetes", "OCI ARM64", "MetalLB", "Nginx"]) {
      expect(within(toggle).getByText(pill)).toBeInTheDocument();
    }
    const details = document.getElementById(toggle.getAttribute("aria-controls"));
    expect(details).toHaveAttribute("hidden");
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(details).not.toHaveAttribute("hidden");
    expect(within(details).getByText(/Decommissioned following Oracle Cloud \(OCI\) Free Tier/)).toBeInTheDocument();
  });

  it("education items have a separator so they never run together", () => {
    render(<App />);
    const list = screen.getByText("Graduated: May 2025").closest("ul");
    expect(list.textContent).toMatch(/Graduated: May 2025\s*·\s*Computer Engineering/);
  });
});
