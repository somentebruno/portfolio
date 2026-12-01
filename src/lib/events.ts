/** Evento global para aplicar um filtro na seção de Projetos (detail = tag). */
export const PROJECT_FILTER_EVENT = "portfolio:filter-projects";

export function filterProjects(tag: string) {
  window.dispatchEvent(new CustomEvent<string>(PROJECT_FILTER_EVENT, { detail: tag }));
}
