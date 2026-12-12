// Inner markup of the permanent TOEFL banner on the home page. build-seo.mjs copies the same
// output into the static index.html, so the pre-rendered and in-app versions never drift.
export function toeflJumboHtml() {
  return `
          <p class="tf-kicker">English test prep</p>
          <p class="tf-title">Free full-length TOEFL iBT practice test</p>
          <p class="tf-note">The 2026 format: all four sections and 120 items, with explanations that teach you why each answer is right.</p>
          <a class="cert-hero-cta cert-hero-cta-primary" href="/toefl/">Take the TOEFL practice test <span aria-hidden="true">→</span></a>`;
}
