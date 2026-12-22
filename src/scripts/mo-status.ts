import { DEFAULT_API_URL } from "../data/inscripcion-mo";

export interface PublicMoConfig {
  inscripciones_abiertas?: boolean;
  areas_deshabilitadas?: unknown;
  monto_total?: string;
  monto_minimo_sena?: string;
  alias_pago?: string;
  titular_pago?: string;
  entidad_pago?: string;
}

declare global {
  interface Window {
    __moConfigPromise?: Promise<PublicMoConfig | null>;
  }
}

export function fetchPublicMoConfig(apiUrl = DEFAULT_API_URL): Promise<PublicMoConfig | null> {
  if (typeof window === "undefined") return Promise.resolve(null);
  if (!window.__moConfigPromise) {
    const base = apiUrl.replace(/\/$/, "");
    window.__moConfigPromise = fetch(`${base}/api/public/config`)
      .then((res) => (res.ok ? (res.json() as Promise<PublicMoConfig>) : null))
      .catch(() => null);
  }
  return window.__moConfigPromise;
}

export function applyClosedRegistrationState(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>("[data-mo-hide-closed]").forEach((el) => {
    el.hidden = true;
    el.classList.add("hidden");
    // Override display utility classes such as .btn / .inline-flex
    el.style.display = "none";
  });

  root.querySelectorAll<HTMLElement>("[data-mo-show-closed]").forEach((el) => {
    el.classList.remove("hidden");
  });

  root.querySelectorAll<HTMLElement>("[data-mo-text-closed]").forEach((el) => {
    const closedText = el.dataset.moTextClosed;
    if (closedText) el.textContent = closedText;
  });

  root.querySelectorAll<HTMLAnchorElement>("a[data-mo-href-closed]").forEach((el) => {
    const closedHref = el.dataset.moHrefClosed;
    if (closedHref) el.setAttribute("href", closedHref);
  });

  root.querySelectorAll<HTMLElement>("[data-mo-badge-closed]").forEach((el) => {
    el.classList.remove("badge-secondary");
    el.classList.add("bg-base-200", "text-base-content", "border", "border-base-content/25");
  });

  root.querySelectorAll<HTMLElement>("[data-mo-promote-closed]").forEach((el) => {
    el.classList.remove("btn-outline", "border-base-content/30", "text-base-content", "hover:border-secondary", "hover:text-secondary");
    el.classList.add("btn-secondary", "text-secondary-content", "border-0", "shadow-lg");
  });
}

export function initMoStatus() {
  const root = document.getElementById("inscripcion-root");
  const apiUrl = root?.dataset.apiUrl || DEFAULT_API_URL;
  void fetchPublicMoConfig(apiUrl).then((cfg) => {
    if (cfg && cfg.inscripciones_abiertas === false) {
      applyClosedRegistrationState(document);
    }
  });
}
