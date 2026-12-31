const LOGOS: Record<string, string> = {
  "marketplace-autolisting": "/case-logos/mp-autolisting.png",
  ent_docs_assist: "/case-logos/enterprise-docs.png",
  "keitaro-campaign-manager": "/case-logos/keitaro.svg",
  photo_metadata_ai: "/case-logos/photo-metadata.svg",
};

export function CaseLogo({ caseId }: { caseId: string }) {
  if (caseId === "agency_leads_crm") {
    return <span className="case-logo case-logo--agency" aria-hidden="true">L</span>;
  }
  const src = LOGOS[caseId];
  return src ? <img className={`case-logo case-logo--${caseId}`} src={src} alt="" aria-hidden="true" /> : null;
}
