// Lab dataset for the Security Operations dashboard.
// Every target here is a fictional sandbox (acme.lab, 10.10.x.x). The workflow and the kinds of
// issues mirror real audit and hardening work, but no client systems or data are shown.

export type Severity = 'critical' | 'high' | 'medium' | 'low';
export type FindingStatus = 'remediated' | 'verified' | 'accepted';

export interface Finding {
  id: string;
  title: string;
  severity: Severity;
  asset: string;
  category: 'Web' | 'Server' | 'Network' | 'TLS';
  cwe: string;
  owasp?: string;
  cvss: number;
  status: FindingStatus;
  summary: string;
  evidence: string;
  fix: string;
}

export const findings: Finding[] = [
  {
    id: 'F-01',
    title: 'SSH allows root login with password authentication',
    severity: 'critical',
    asset: 'vps-01.acme.lab:22',
    category: 'Server',
    cwe: 'CWE-287',
    cvss: 9.1,
    status: 'verified',
    summary:
      'The public VPS accepted interactive root logins with a password, so one guessed or reused credential gave full control of the host.',
    evidence: `$ nmap -p22 --script ssh-auth-methods vps-01.acme.lab
22/tcp open  ssh
| ssh-auth-methods:
|   Supported authentication methods:
|     publickey
|_    password

$ grep -E '^(PermitRootLogin|PasswordAuthentication)' /etc/ssh/sshd_config
PermitRootLogin yes
PasswordAuthentication yes`,
    fix: 'Disabled root login and password auth, enforced key-based login for a named sudo user, added fail2ban and limited port 22 to the admin VPN range. Retest showed publickey only.',
  },
  {
    id: 'F-02',
    title: 'SQL injection in the login form',
    severity: 'high',
    asset: 'https://portal.acme.lab/login',
    category: 'Web',
    cwe: 'CWE-89',
    owasp: 'A03 Injection',
    cvss: 8.6,
    status: 'verified',
    summary:
      'The username field was concatenated into a SQL query. A boolean payload changed the response, proving the input reached the database unescaped.',
    evidence: `POST /login HTTP/1.1
Host: portal.acme.lab
Content-Type: application/x-www-form-urlencoded

username=admin'+OR+'1'%3D'1'--+-&password=x

HTTP/1.1 302 Found
Location: /dashboard
Set-Cookie: sid=9f3c...; Path=/`,
    fix: 'Replaced string-built SQL with parameterised queries, added server-side input validation and a generic login error. Payload now returns 401.',
  },
  {
    id: 'F-03',
    title: 'Reflected XSS in the search parameter',
    severity: 'high',
    asset: 'https://www.acme.lab/search?q=',
    category: 'Web',
    cwe: 'CWE-79',
    owasp: 'A03 Injection',
    cvss: 7.4,
    status: 'verified',
    summary:
      'The q parameter was written back into the page without encoding, so a crafted link could run script in a visitor’s session.',
    evidence: `GET /search?q=%3Csvg%20onload%3Dalert(document.domain)%3E HTTP/1.1
Host: www.acme.lab

HTTP/1.1 200 OK
Content-Type: text/html
...
<h2>Results for <svg onload=alert(document.domain)></h2>`,
    fix: 'Context-aware output encoding in the template, plus a Content-Security-Policy with no inline scripts. The payload now renders as text.',
  },
  {
    id: 'F-04',
    title: 'Profile update has no CSRF protection',
    severity: 'high',
    asset: 'https://portal.acme.lab/account',
    category: 'Web',
    cwe: 'CWE-352',
    owasp: 'A01 Broken Access Control',
    cvss: 7.1,
    status: 'remediated',
    summary:
      'The account form accepted cross-site POST requests with only the session cookie, so another site could change a signed-in user’s email.',
    evidence: `<form action="https://portal.acme.lab/account" method="POST">
  <input name="email" value="attacker@evil.example">
</form>
<script>document.forms[0].submit()</script>

=> 200 OK, email changed (no token, cookie SameSite=None)`,
    fix: 'Added synchroniser CSRF tokens on state-changing routes and set session cookies to SameSite=Lax; Secure; HttpOnly.',
  },
  {
    id: 'F-05',
    title: 'Flat network: office LAN can reach database servers',
    severity: 'medium',
    asset: '10.10.0.0/16',
    category: 'Network',
    cwe: 'CWE-923',
    cvss: 6.5,
    status: 'verified',
    summary:
      'Staff workstations and servers shared one broadcast domain, so any compromised laptop could talk directly to MySQL on the server segment.',
    evidence: `ws-14$ nc -zv 10.10.20.5 3306
Connection to 10.10.20.5 3306 port [tcp/mysql] succeeded!

core-sw# show vlan brief
1    default    active    Gi0/1-24`,
    fix: 'Split into user, server and management VLANs, routed between them through the firewall with default-deny ACLs, and only allowed app-to-DB traffic on 3306.',
  },
  {
    id: 'F-06',
    title: 'Legacy TLS 1.0 and 1.1 enabled',
    severity: 'medium',
    asset: 'www.acme.lab:443',
    category: 'TLS',
    cwe: 'CWE-326',
    owasp: 'A02 Cryptographic Failures',
    cvss: 5.9,
    status: 'verified',
    summary: 'The web server still negotiated deprecated protocol versions and CBC cipher suites.',
    evidence: `$ nmap --script ssl-enum-ciphers -p443 www.acme.lab
|   TLSv1.0:
|     ciphers:
|       TLS_RSA_WITH_AES_128_CBC_SHA - C
|   TLSv1.1: ...
|_  least strength: C`,
    fix: 'Restricted nginx to TLS 1.2 and 1.3 with modern AEAD ciphers and enabled HSTS. Least strength now A.',
  },
  {
    id: 'F-07',
    title: 'Missing HTTP security headers',
    severity: 'medium',
    asset: 'https://www.acme.lab',
    category: 'Web',
    cwe: 'CWE-693',
    owasp: 'A05 Security Misconfiguration',
    cvss: 5.3,
    status: 'verified',
    summary: 'No HSTS, CSP, X-Content-Type-Options or frame protections were sent, leaving clickjacking and downgrade paths open.',
    evidence: `$ curl -sI https://www.acme.lab | grep -iE 'strict|content-security|x-frame|x-content'
(no output)`,
    fix: 'Added HSTS (2 years, includeSubDomains), a strict CSP, nosniff, frame-ancestors none and a tight Referrer-Policy at the edge.',
  },
  {
    id: 'F-08',
    title: 'Web server leaks its exact version',
    severity: 'low',
    asset: 'www.acme.lab',
    category: 'Server',
    cwe: 'CWE-200',
    owasp: 'A06 Vulnerable Components',
    cvss: 3.7,
    status: 'remediated',
    summary: 'Response headers and error pages exposed the nginx build, which speeds up targeted exploit searches.',
    evidence: `HTTP/1.1 404 Not Found
Server: nginx/1.18.0 (Ubuntu)`,
    fix: 'Set server_tokens off, upgraded nginx through the package manager and replaced default error pages.',
  },
  {
    id: 'F-09',
    title: 'Directory listing on /uploads',
    severity: 'low',
    asset: 'https://www.acme.lab/uploads/',
    category: 'Web',
    cwe: 'CWE-548',
    owasp: 'A05 Security Misconfiguration',
    cvss: 3.1,
    status: 'remediated',
    summary: 'The uploads folder returned an autoindex page listing every stored file name.',
    evidence: `GET /uploads/ HTTP/1.1

HTTP/1.1 200 OK
<title>Index of /uploads/</title>`,
    fix: 'Disabled autoindex and moved uploads behind signed, expiring URLs.',
  },
  {
    id: 'F-10',
    title: 'Unused SMB share exposed on the file server',
    severity: 'low',
    asset: '10.10.20.9:445',
    category: 'Network',
    cwe: 'CWE-284',
    cvss: 3.5,
    status: 'accepted',
    summary: 'A read-only legacy share was still reachable from the user VLAN. The business needed it for one quarter longer.',
    evidence: `$ smbclient -L //10.10.20.9 -N
  Sharename   Type   Comment
  archive$    Disk   legacy scans`,
    fix: 'Risk accepted with an owner and an expiry date; access limited to one security group and logged until decommission.',
  },
];

export const severityMeta: Record<Severity, { label: string; dot: string; pill: string; bar: string }> = {
  critical: {
    label: 'Critical',
    dot: 'bg-red-500',
    pill: 'bg-red-500/15 text-red-600 dark:text-red-400 border-red-500/30',
    bar: '#ef4444',
  },
  high: {
    label: 'High',
    dot: 'bg-orange-500',
    pill: 'bg-orange-500/15 text-orange-600 dark:text-orange-400 border-orange-500/30',
    bar: '#f97316',
  },
  medium: {
    label: 'Medium',
    dot: 'bg-amber-400',
    pill: 'bg-amber-400/15 text-amber-600 dark:text-amber-300 border-amber-400/30',
    bar: '#fbbf24',
  },
  low: {
    label: 'Low',
    dot: 'bg-sky-400',
    pill: 'bg-sky-400/15 text-sky-600 dark:text-sky-300 border-sky-400/30',
    bar: '#38bdf8',
  },
};

export const statusMeta: Record<FindingStatus, { label: string; cls: string }> = {
  verified: { label: 'Fixed + retested', cls: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/30' },
  remediated: { label: 'Fixed', cls: 'text-teal-600 dark:text-teal-300 bg-teal-500/10 border-teal-500/30' },
  accepted: { label: 'Risk accepted', cls: 'text-gray-600 dark:text-gray-300 bg-gray-500/10 border-gray-500/30' },
};

// Attack path graph: what was learned, how it chained, and what closed it.
export type NodeKind = 'start' | 'recon' | 'fact' | 'finding' | 'proof' | 'fix';

export interface GraphNode {
  id: string;
  kind: NodeKind;
  label: string;
  x: number;
  y: number;
  detail: string;
  findingId?: string;
}

export interface GraphEdge {
  from: string;
  to: string;
  type: 'spawns' | 'yields' | 'proves' | 'closes';
}

export const nodeMeta: Record<NodeKind, { label: string; color: string }> = {
  start: { label: 'Scope', color: '#94a3b8' },
  recon: { label: 'Recon', color: '#6366f1' },
  fact: { label: 'Fact', color: '#f59e0b' },
  finding: { label: 'Finding', color: '#ef4444' },
  proof: { label: 'Proof', color: '#a855f7' },
  fix: { label: 'Fix', color: '#10b981' },
};

export const edgeMeta: Record<GraphEdge['type'], string> = {
  spawns: '#6366f1',
  yields: '#f59e0b',
  proves: '#ef4444',
  closes: '#10b981',
};

export const graphNodes: GraphNode[] = [
  { id: 'scope', kind: 'start', label: 'Scope: acme.lab', x: 70, y: 210, detail: 'Signed rules of engagement: external web, one VPS and the office network. No DoS, no social engineering, testing window agreed with IT.' },
  { id: 'r-web', kind: 'recon', label: 'Web crawl', x: 230, y: 90, detail: 'Mapped routes, forms and parameters with a crawler and a proxy, then reviewed every input that reaches the server.' },
  { id: 'r-port', kind: 'recon', label: 'Port scan', x: 230, y: 210, detail: 'Service and version scan of the public VPS and the server subnet.' },
  { id: 'r-lan', kind: 'recon', label: 'LAN sweep', x: 230, y: 330, detail: 'From a staff workstation: ARP and ping sweep, then checked which server ports were reachable.' },
  { id: 'f-forms', kind: 'fact', label: 'Login, search inputs', x: 400, y: 60, detail: 'Two inputs reflected or processed user data without obvious encoding.' },
  { id: 'f-ssh', kind: 'fact', label: 'SSH: password auth', x: 400, y: 170, detail: 'sshd advertised password authentication on a public IP.' },
  { id: 'f-tls', kind: 'fact', label: 'TLS 1.0 offered', x: 400, y: 250, detail: 'Cipher enumeration showed legacy protocol support.' },
  { id: 'f-flat', kind: 'fact', label: 'One VLAN for all', x: 400, y: 340, detail: 'Workstations could reach MySQL on 10.10.20.5 directly.' },
  { id: 'v-sqli', kind: 'finding', label: 'SQL injection', x: 570, y: 40, findingId: 'F-02', detail: 'Boolean payload bypassed login.' },
  { id: 'v-xss', kind: 'finding', label: 'Reflected XSS', x: 570, y: 110, findingId: 'F-03', detail: 'Unencoded q parameter.' },
  { id: 'v-ssh', kind: 'finding', label: 'Root via SSH', x: 570, y: 190, findingId: 'F-01', detail: 'Root + password login allowed.' },
  { id: 'v-tls', kind: 'finding', label: 'Weak TLS', x: 570, y: 260, findingId: 'F-06', detail: 'Deprecated protocols.' },
  { id: 'v-flat', kind: 'finding', label: 'No segmentation', x: 570, y: 340, findingId: 'F-05', detail: 'Flat network.' },
  { id: 'p-req', kind: 'proof', label: 'Captured req/resp', x: 740, y: 75, detail: 'Each web finding is backed by the exact HTTP request and response that proves it, saved with the report.' },
  { id: 'p-cfg', kind: 'proof', label: 'Config + scan logs', x: 740, y: 225, detail: 'sshd_config lines and scanner output attached as evidence, timestamps included.' },
  { id: 'p-net', kind: 'proof', label: 'Port reachability', x: 740, y: 340, detail: 'nc and switch VLAN output showing the cross-segment path.' },
  { id: 'x-code', kind: 'fix', label: 'Param SQL + CSP', x: 910, y: 75, detail: 'Code fixes and headers deployed, then the same payloads replayed: blocked.' },
  { id: 'x-host', kind: 'fix', label: 'Hardened host', x: 910, y: 225, detail: 'Key-only SSH, fail2ban, TLS 1.2+, server_tokens off. Retest clean.' },
  { id: 'x-vlan', kind: 'fix', label: 'VLANs + ACLs', x: 910, y: 340, detail: 'User, server and management VLANs with default-deny inter-VLAN ACLs.' },
];

export const graphEdges: GraphEdge[] = [
  { from: 'scope', to: 'r-web', type: 'spawns' },
  { from: 'scope', to: 'r-port', type: 'spawns' },
  { from: 'scope', to: 'r-lan', type: 'spawns' },
  { from: 'r-web', to: 'f-forms', type: 'yields' },
  { from: 'r-port', to: 'f-ssh', type: 'yields' },
  { from: 'r-port', to: 'f-tls', type: 'yields' },
  { from: 'r-lan', to: 'f-flat', type: 'yields' },
  { from: 'f-forms', to: 'v-sqli', type: 'proves' },
  { from: 'f-forms', to: 'v-xss', type: 'proves' },
  { from: 'f-ssh', to: 'v-ssh', type: 'proves' },
  { from: 'f-tls', to: 'v-tls', type: 'proves' },
  { from: 'f-flat', to: 'v-flat', type: 'proves' },
  { from: 'v-sqli', to: 'p-req', type: 'proves' },
  { from: 'v-xss', to: 'p-req', type: 'proves' },
  { from: 'v-ssh', to: 'p-cfg', type: 'proves' },
  { from: 'v-tls', to: 'p-cfg', type: 'proves' },
  { from: 'v-flat', to: 'p-net', type: 'proves' },
  { from: 'p-req', to: 'x-code', type: 'closes' },
  { from: 'p-cfg', to: 'x-host', type: 'closes' },
  { from: 'p-net', to: 'x-vlan', type: 'closes' },
];

// Hardening benchmark, scored before and after remediation.
export interface Control {
  area: string;
  control: string;
  before: boolean;
  after: boolean;
  ref: string;
}

export const controls: Control[] = [
  { area: 'Access', control: 'SSH key-only, root login disabled', before: false, after: true, ref: 'CIS 5.2' },
  { area: 'Access', control: 'MFA on admin panels and VPN', before: false, after: true, ref: 'CIS 6.5' },
  { area: 'Access', control: 'Brute-force protection (fail2ban)', before: false, after: true, ref: 'CIS 6.2' },
  { area: 'Network', control: 'Host firewall default-deny (ufw)', before: true, after: true, ref: 'CIS 3.5' },
  { area: 'Network', control: 'User / server / mgmt VLANs', before: false, after: true, ref: 'CIS 12.2' },
  { area: 'Network', control: 'Inter-VLAN ACLs, DB port scoped', before: false, after: true, ref: 'CIS 12.3' },
  { area: 'Crypto', control: 'TLS 1.2+ only, HSTS enabled', before: false, after: true, ref: 'CIS 3.10' },
  { area: 'Web', control: 'CSP, nosniff, frame-ancestors', before: false, after: true, ref: 'OWASP ASVS 14.4' },
  { area: 'Web', control: 'Parameterised queries everywhere', before: false, after: true, ref: 'ASVS 5.3' },
  { area: 'System', control: 'Unattended security updates', before: true, after: true, ref: 'CIS 7.3' },
  { area: 'System', control: 'Central auth and sudo logging', before: false, after: true, ref: 'CIS 8.2' },
  { area: 'System', control: 'Legacy SMB share decommissioned', before: false, after: false, ref: 'CIS 4.8' },
];

export const timeline = [
  { day: 'Day 1', text: 'Scope, rules of engagement and asset list agreed' },
  { day: 'Day 2', text: 'Recon: crawl, port and service scans, LAN sweep' },
  { day: 'Day 3', text: 'Manual testing; 10 findings confirmed with evidence' },
  { day: 'Day 4', text: 'Report written for IT and for management' },
  { day: 'Day 6', text: 'Fixes deployed: code, host hardening, VLANs' },
  { day: 'Day 7', text: 'Retest: 9 closed, 1 risk accepted with expiry' },
];
