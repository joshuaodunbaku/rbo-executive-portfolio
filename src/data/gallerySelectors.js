import {
  FLAGSHIP_PROJECTS,
  CURRENT_APPOINTMENTS,
  PREVIOUS_APPOINTMENTS,
  MEDIA_APPEARANCES,
  PUBLICATIONS,
  HONOURS_AWARDS,
} from "./executiveData";
import {
  VISUAL_RESOURCES,
  GALLERY_CATEGORIES,
  LEGACY_SECTION_MAP,
} from "./visualResources";

const ALL_APPOINTMENTS = [...CURRENT_APPOINTMENTS, ...PREVIOUS_APPOINTMENTS];

const PROJECT_BY_ID = new Map(FLAGSHIP_PROJECTS.map((p) => [p.id, p]));
const APPOINTMENT_BY_ID = new Map(ALL_APPOINTMENTS.map((a) => [a.id, a]));
const MEDIA_BY_ID = new Map(MEDIA_APPEARANCES.map((m) => [m.id, m]));
const PUBLICATION_BY_ID = new Map(PUBLICATIONS.map((p) => [p.id, p]));
const AWARD_BY_ID = new Map(HONOURS_AWARDS.map((a) => [a.id, a]));

/** Resolve a legacy ?section= value to a canonical category id. */
export function normalizeCategoryId(sectionParam) {
  if (!sectionParam || sectionParam === "all") return "all";
  if (GALLERY_CATEGORIES.some((c) => c.id === sectionParam)) return sectionParam;
  return LEGACY_SECTION_MAP[sectionParam] || "all";
}

/** All resources belonging to a canonical category id. */
export function getResourcesByCategory(categoryId) {
  if (!categoryId || categoryId === "all") return VISUAL_RESOURCES;
  return VISUAL_RESOURCES.filter((r) =>
    (r.categories || []).includes(categoryId),
  );
}

/** Resources linked to a flagship project id. */
export function getResourcesByProject(projectId) {
  return VISUAL_RESOURCES.filter((r) => r.relatedProject === projectId);
}

/** Resources linked to a media appearance id (gallery <-> media record). */
export function getResourcesByMedia(mediaId) {
  return VISUAL_RESOURCES.filter((r) => r.relatedMedia === mediaId);
}

/**
 * Explicit flagship-project -> appointment links. Appointment discovery
 * flows through these verified relationships rather than fuzzy text
 * matching, so unrelated roles never surface each other's evidence.
 */
const PROJECT_APPOINTMENT_LINKS = {
  "proj-nadih": ["nadih"],
  "proj-tomato-ghp": ["dfid-gems4-im"],
  "proj-rice-mapping": ["coffey-gems4-gim", "jmsf"],
  "proj-greenport-cea": ["greenport", "jmsf"],
  "proj-edo-poultry": ["jmsf"],
};

/**
 * Resources linked to an appointment id — either directly via
 * `relatedAppointment`, or indirectly through a related flagship
 * project documented against that appointment.
 */
export function getResourcesByAppointment(appointmentId) {
  return VISUAL_RESOURCES.filter(
    (r) =>
      r.relatedAppointment === appointmentId ||
      (r.relatedProject &&
        (PROJECT_APPOINTMENT_LINKS[r.relatedProject] || []).includes(
          appointmentId,
        )),
  );
}

/** Resources linked to a publication or award id. */
export function getResourcesByPublication(publicationId) {
  return VISUAL_RESOURCES.filter(
    (r) => r.relatedPublication === publicationId || r.id === publicationId,
  );
}
export function getResourcesByAward(awardId) {
  return VISUAL_RESOURCES.filter((r) => r.relatedAward === awardId);
}

const VERIFICATION_RANK = {
  verified: 0,
  probable: 1,
  needs_confirmation: 2,
};

/**
 * Priority tier (lower sorts first):
 *   0 – video resources with a working original-source link
 *   1 – any resource with an original-source link
 *   2 – resources tied to a flagship project
 *   3 – everything else
 *   4 – needs_confirmation always sorts last, whatever its tier
 */
export function resourcePriorityTier(resource) {
  if (resource.verificationStatus === "needs_confirmation") return 4;
  if (resource.resourceType === "video" && resource.sourceUrl) return 0;
  if (resource.sourceUrl) return 1;
  if (resource.relatedProject) return 2;
  return 3;
}

function parseResourceDate(dateStr) {
  if (!dateStr) return 0;
  const years = String(dateStr).match(/\d{4}/g);
  if (years) return Math.max(...years.map(Number));
  const parsed = Date.parse(dateStr);
  return Number.isNaN(parsed) ? 0 : new Date(parsed).getFullYear() || 0;
}

/**
 * Canonical ordering for the gallery: source-link priority first,
 * then featured status, verification strength, date and stable id.
 * Never mutates the input array.
 */
export function sortResourcesByPriority(resources) {
  return [...resources].sort((a, b) => {
    const tierDiff = resourcePriorityTier(a) - resourcePriorityTier(b);
    if (tierDiff !== 0) return tierDiff;
    if (!!b.featured !== !!a.featured) return b.featured ? 1 : -1;
    const verDiff =
      (VERIFICATION_RANK[a.verificationStatus] ?? 3) -
      (VERIFICATION_RANK[b.verificationStatus] ?? 3);
    if (verDiff !== 0) return verDiff;
    const dateDiff = parseResourceDate(b.date) - parseResourceDate(a.date);
    if (dateDiff !== 0) return dateDiff;
    return String(a.id).localeCompare(String(b.id));
  });
}

/** Human-readable text used for keyword search, incl. linked entities. */
function searchableText(resource) {
  const parts = [
    resource.title,
    resource.caption,
    resource.alt,
    resource.category,
    resource.location,
    resource.sourceType,
    ...(resource.tags || []),
    ...(resource.categories || []).map(
      (id) => GALLERY_CATEGORIES.find((c) => c.id === id)?.label,
    ),
  ];
  if (resource.relatedProject) {
    const p = PROJECT_BY_ID.get(resource.relatedProject);
    if (p) parts.push(p.title, p.institution, p.category, ...(p.partners || []));
  }
  if (resource.relatedAppointment) {
    const a = APPOINTMENT_BY_ID.get(resource.relatedAppointment);
    if (a) parts.push(a.role, a.organisation);
  }
  if (resource.relatedMedia) {
    const m = MEDIA_BY_ID.get(resource.relatedMedia);
    if (m) parts.push(m.title, m.outlet, m.summary, m.mobileSummary);
  }
  if (resource.relatedPublication) {
    const pub = PUBLICATION_BY_ID.get(resource.relatedPublication);
    if (pub) parts.push(pub.title, pub.platform, pub.category);
  }
  if (resource.relatedAward) {
    const award = AWARD_BY_ID.get(resource.relatedAward);
    if (award) parts.push(award.title, award.issuer);
  }
  return parts.filter(Boolean).join(" ").toLowerCase();
}

/**
 * Filter + search + priority-sort in one pass.
 * options: { categoryId, projectId, mediaId, appointmentId, query }
 */
export function filterResources({
  categoryId = "all",
  projectId = null,
  mediaId = null,
  appointmentId = null,
  query = "",
} = {}) {
  let resources = getResourcesByCategory(categoryId);

  if (projectId) {
    resources = resources.filter((r) => r.relatedProject === projectId);
  }
  if (mediaId) {
    resources = resources.filter((r) => r.relatedMedia === mediaId);
  }
  if (appointmentId) {
    const related = new Set(
      getResourcesByAppointment(appointmentId).map((r) => r.id),
    );
    resources = resources.filter((r) => related.has(r.id));
  }

  const normalizedQuery = query.trim().toLowerCase();
  if (normalizedQuery) {
    resources = resources.filter((r) =>
      searchableText(r).includes(normalizedQuery),
    );
  }

  return sortResourcesByPriority(resources);
}
