// Well-known ports for the /subnetting/ Ports drill. The list is exactly the protocol and port
// table of CompTIA Network+ N10-009 V9 exam objective 1.4 ("Explain common networking ports,
// protocols, services, and traffic types", Exam Objectives Document Version 6.0, (c) 2023 CompTIA).
// `iana` is each port's entry in the IANA Service Name and Transport Protocol Port Number Registry
// (https://www.iana.org/assignments/service-names-port-numbers, CSV checked 2026-12-21):
// service name, port and the transports IANA registers it for (t: 'tu' TCP and UDP, 'u' UDP only).
// Notes (snt.portNote.<id>): SFTP has no port of its own on the exam list, it runs inside SSH on 22
// (IANA's port 115 "sftp" is the older Simple File Transfer Protocol); CompTIA's SMTPS 587 is IANA's
// "submission" (RFC 6409); IANA registers 514/udp as syslog and 514/tcp as "shell".
export const PORTS = [
  { id: 'ftp', note: true, abbr: 'FTP', name: 'File Transfer Protocol', ports: [20, 21], iana: [['ftp-data', 20, 'tu'], ['ftp', 21, 'tu']] },
  { id: 'sftp', note: true, abbr: 'SFTP', name: 'Secure File Transfer Protocol', ports: [22], iana: [['ssh', 22, 'tu']] },
  { id: 'ssh', abbr: 'SSH', name: 'Secure Shell', ports: [22], iana: [['ssh', 22, 'tu']] },
  { id: 'telnet', abbr: 'Telnet', name: 'Telnet', ports: [23], iana: [['telnet', 23, 'tu']] },
  { id: 'smtp', abbr: 'SMTP', name: 'Simple Mail Transfer Protocol', ports: [25], iana: [['smtp', 25, 'tu']] },
  { id: 'dns', abbr: 'DNS', name: 'Domain Name System', ports: [53], iana: [['domain', 53, 'tu']] },
  { id: 'dhcp', note: true, abbr: 'DHCP', name: 'Dynamic Host Configuration Protocol', ports: [67, 68], iana: [['bootps', 67, 'tu'], ['bootpc', 68, 'tu']] },
  { id: 'tftp', abbr: 'TFTP', name: 'Trivial File Transfer Protocol', ports: [69], iana: [['tftp', 69, 'tu']] },
  { id: 'http', abbr: 'HTTP', name: 'Hypertext Transfer Protocol', ports: [80], iana: [['http', 80, 'tu']] },
  { id: 'ntp', abbr: 'NTP', name: 'Network Time Protocol', ports: [123], iana: [['ntp', 123, 'tu']] },
  { id: 'snmp', note: true, abbr: 'SNMP', name: 'Simple Network Management Protocol', ports: [161, 162], iana: [['snmp', 161, 'tu'], ['snmptrap', 162, 'tu']] },
  { id: 'ldap', abbr: 'LDAP', name: 'Lightweight Directory Access Protocol', ports: [389], iana: [['ldap', 389, 'tu']] },
  { id: 'https', abbr: 'HTTPS', name: 'Hypertext Transfer Protocol Secure', ports: [443], iana: [['https', 443, 'tu']] },
  { id: 'smb', abbr: 'SMB', name: 'Server Message Block', ports: [445], iana: [['microsoft-ds', 445, 'tu']] },
  { id: 'syslog', note: true, abbr: 'Syslog', name: 'Syslog', ports: [514], iana: [['syslog', 514, 'u']] },
  { id: 'smtps', note: true, abbr: 'SMTPS', name: 'Simple Mail Transfer Protocol Secure', ports: [587], iana: [['submission', 587, 'tu']] },
  { id: 'ldaps', abbr: 'LDAPS', name: 'Lightweight Directory Access Protocol over SSL', ports: [636], iana: [['ldaps', 636, 'tu']] },
  { id: 'sql', abbr: 'SQL Server', name: 'Structured Query Language Server', ports: [1433], iana: [['ms-sql-s', 1433, 'tu']] },
  { id: 'rdp', abbr: 'RDP', name: 'Remote Desktop Protocol', ports: [3389], iana: [['ms-wbt-server', 3389, 'tu']] },
  { id: 'sip', note: true, abbr: 'SIP', name: 'Session Initiation Protocol', ports: [5060, 5061], iana: [['sip', 5060, 'tu'], ['sips', 5061, 'tu']] },
];
