// Short test name for daily labels and the share line: the exam code when the name already ends
// with it in parentheses ("Certified Ethical Hacker (CEH)" gives CEH), else the full name.
export function dailyShortName(cert) {
  return cert.name.includes(`(${cert.code})`) ? cert.code : cert.name;
}
