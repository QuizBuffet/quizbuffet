// Settings for the /subnetting/ practice page (scripts/build-subnetting.mjs, js/pages/subnetting/*).
// Prefixes /8 to /30 only: /31 (RFC 3021 point-to-point, 2 usable addresses, no broadcast) and
// /32 (one host) do not follow the 2^h - 2 rule, so the drill never asks about them.
export const SUBNET = {
  MIN: 8,
  MAX: 30,
  // Exams lean on /20 to /30: those prefixes are drawn WEIGHT_HIGH times as often as /8 to /19.
  HIGH_FROM: 20,
  WEIGHT_HIGH: 4,
  // Answers before a drill session is reported (subnet_drill event).
  MIN_REPORT: 5,
  // Live tests whose cert page links /subnetting/ (networking exams that test subnetting or ports).
  CERTS: ['comptia-network-plus', 'cisco-ccna', 'comptia-a-plus-core-1', 'cisco-ccst-networking',
    'its-networking', 'its-network-security', 'aws-advanced-networking-specialty'],
  // The worked example on the static page.
  EXAMPLE: { ip: '172.16.45.200', prefix: 26 },
};
