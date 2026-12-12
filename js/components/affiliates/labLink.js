// Optional hands-on lab link from cert.studyNextLab ({ label, url }); null when unset.
export function labLink(cert) {
  const lab = cert && cert.studyNextLab;
  return lab && lab.url && lab.label ? { provider: 'lab', label: lab.label, url: lab.url } : null;
}
