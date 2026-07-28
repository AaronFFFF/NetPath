type Node = {
  id: string;
  label: string;
  role: string;
  x: number;
  y: number;
};

type Link = {
  from: string;
  to: string;
  label?: string;
};

type Topology = {
  nodes: Node[];
  links: Link[];
};

const VIEWBOX_WIDTH = 1000;
const VIEWBOX_HEIGHT = 420;
const NODE_WIDTH = 150;
const NODE_HEIGHT = 72;
const X_PADDING = 110;
const Y_PADDING = 42;

const topologies: Record<string, Topology> = {
  "subnet-a-branch-office": {
    nodes: [
      { id: "pca", label: "PC-A", role: "LAN A", x: 7, y: 30 },
      { id: "swa", label: "SW-A", role: "ACCESS", x: 24, y: 30 },
      { id: "r1", label: "R1", role: "BRANCH", x: 42, y: 30 },
      { id: "r2", label: "R2", role: "REMOTE", x: 62, y: 64 },
      { id: "swb", label: "SW-B", role: "ACCESS", x: 79, y: 64 },
      { id: "pcb", label: "PC-B", role: "LAN D", x: 93, y: 64 },
    ],
    links: [
      { from: "pca", to: "swa", label: "/27" },
      { from: "swa", to: "r1" },
      { from: "r1", to: "r2", label: "TRANSIT" },
      { from: "r2", to: "swb" },
      { from: "swb", to: "pcb", label: "/27" },
    ],
  },
  "diagnose-an-ethernet-link": {
    nodes: [
      { id: "pca", label: "PC-A", role: "CLIENT", x: 8, y: 68 },
      { id: "sw1", label: "SW1", role: "Gi0/1", x: 34, y: 40 },
      { id: "sw2", label: "SW2", role: "Gi0/1", x: 66, y: 40 },
      { id: "pcb", label: "PC-B", role: "CLIENT", x: 92, y: 68 },
    ],
    links: [
      { from: "pca", to: "sw1" },
      { from: "sw1", to: "sw2", label: "CHECK BOTH ENDS" },
      { from: "sw2", to: "pcb" },
    ],
  },
  "build-a-vlan-campus": {
    nodes: [
      { id: "pc10", label: "PC-10", role: "VLAN 10", x: 8, y: 22 },
      { id: "phone20", label: "PHONE", role: "VLAN 20", x: 8, y: 76 },
      { id: "sw1", label: "SW1", role: "ACCESS", x: 31, y: 48 },
      { id: "sw2", label: "SW2", role: "ACCESS", x: 60, y: 48 },
      { id: "r1", label: "R1", role: "802.1Q", x: 88, y: 48 },
    ],
    links: [
      { from: "pc10", to: "sw1", label: "ACCESS 10" },
      { from: "phone20", to: "sw1", label: "VOICE 20" },
      { from: "sw1", to: "sw2", label: "TRUNK" },
      { from: "sw2", to: "r1", label: "TRUNK" },
    ],
  },
  "harden-spanning-tree": {
    nodes: [
      { id: "sw1", label: "SW1", role: "ROOT", x: 50, y: 18 },
      { id: "sw2", label: "SW2", role: "SECONDARY", x: 22, y: 72 },
      { id: "sw3", label: "SW3", role: "ACCESS", x: 78, y: 72 },
      { id: "pc", label: "PC-A", role: "EDGE", x: 94, y: 24 },
    ],
    links: [
      { from: "sw1", to: "sw2" },
      { from: "sw1", to: "sw3" },
      { from: "sw2", to: "sw3", label: "REDUNDANT" },
      { from: "sw3", to: "pc", label: "PORTFAST" },
    ],
  },
  "static-routing-rescue": {
    nodes: [
      { id: "pca", label: "PC-A", role: "LAN A", x: 5, y: 50 },
      { id: "r1", label: "R1", role: "EDGE", x: 25, y: 50 },
      { id: "r2", label: "R2", role: "TRANSIT", x: 50, y: 26 },
      { id: "r3", label: "R3", role: "EDGE", x: 75, y: 50 },
      { id: "pcb", label: "PC-B", role: "LAN B", x: 95, y: 50 },
    ],
    links: [
      { from: "pca", to: "r1" },
      { from: "r1", to: "r2", label: "PRIMARY" },
      { from: "r2", to: "r3", label: "PRIMARY" },
      { from: "r1", to: "r3", label: "FLOATING" },
      { from: "r3", to: "pcb" },
    ],
  },
  "form-ospf-neighbors": {
    nodes: [
      { id: "r1", label: "R1", role: "RID 1.1.1.1", x: 50, y: 18 },
      { id: "r2", label: "R2", role: "RID 2.2.2.2", x: 20, y: 70 },
      { id: "r3", label: "R3", role: "RID 3.3.3.3", x: 80, y: 70 },
    ],
    links: [
      { from: "r1", to: "r2", label: "AREA 0" },
      { from: "r1", to: "r3", label: "AREA 0" },
      { from: "r2", to: "r3", label: "AREA 0" },
    ],
  },
  "deliver-dhcp-and-nat": {
    nodes: [
      { id: "pc", label: "CLIENTS", role: "DHCP", x: 5, y: 65 },
      { id: "sw", label: "SW1", role: "ACCESS", x: 24, y: 65 },
      { id: "r1", label: "R1", role: "RELAY / NAT", x: 47, y: 45 },
      { id: "dhcp", label: "DHCP", role: "SERVER", x: 47, y: 86 },
      { id: "isp", label: "ISP", role: "OUTSIDE", x: 70, y: 45 },
      { id: "web", label: "WEB", role: "PUBLIC", x: 93, y: 45 },
    ],
    links: [
      { from: "pc", to: "sw" },
      { from: "sw", to: "r1", label: "INSIDE" },
      { from: "r1", to: "dhcp", label: "UNICAST RELAY" },
      { from: "r1", to: "isp", label: "PAT" },
      { from: "isp", to: "web" },
    ],
  },
  "operate-with-ssh-ntp-syslog": {
    nodes: [
      { id: "admin", label: "ADMIN", role: "SSH CLIENT", x: 6, y: 50 },
      { id: "sw", label: "SW1", role: "MANAGED", x: 32, y: 50 },
      { id: "r1", label: "R1", role: "MANAGED", x: 58, y: 50 },
      { id: "ntp", label: "NTP", role: "TIME", x: 86, y: 25 },
      { id: "log", label: "SYSLOG", role: "EVENTS", x: 86, y: 75 },
    ],
    links: [
      { from: "admin", to: "sw", label: "SSH" },
      { from: "sw", to: "r1", label: "SSH" },
      { from: "r1", to: "ntp", label: "UDP 123" },
      { from: "r1", to: "log", label: "SYSLOG" },
    ],
  },
  "filter-traffic-with-acls": {
    nodes: [
      { id: "users", label: "USERS", role: "VLAN 10", x: 7, y: 24 },
      { id: "mgmt", label: "MGMT", role: "VLAN 99", x: 7, y: 76 },
      { id: "r1", label: "R1", role: "ACL EDGE", x: 48, y: 50 },
      { id: "server", label: "SERVER", role: "TCP SERVICE", x: 92, y: 50 },
    ],
    links: [
      { from: "users", to: "r1", label: "FILTER" },
      { from: "mgmt", to: "r1", label: "PERMIT MGMT" },
      { from: "r1", to: "server", label: "SERVER VLAN" },
    ],
  },
  "secure-the-access-layer": {
    nodes: [
      { id: "pc1", label: "PC-1", role: "UNTRUSTED", x: 5, y: 20 },
      { id: "pc2", label: "PC-2", role: "UNTRUSTED", x: 5, y: 80 },
      { id: "sw", label: "SW1", role: "SNOOPING / DAI", x: 48, y: 50 },
      { id: "dhcp", label: "DHCP", role: "TRUSTED", x: 92, y: 25 },
      { id: "r1", label: "R1", role: "GATEWAY", x: 92, y: 75 },
    ],
    links: [
      { from: "pc1", to: "sw", label: "UNTRUSTED" },
      { from: "pc2", to: "sw", label: "UNTRUSTED" },
      { from: "sw", to: "dhcp", label: "TRUSTED" },
      { from: "sw", to: "r1", label: "UPLINK" },
    ],
  },
  "read-a-network-api": {
    nodes: [
      { id: "client", label: "API CLIENT", role: "HTTPS", x: 8, y: 50 },
      { id: "controller", label: "CONTROLLER", role: "REST API", x: 44, y: 50 },
      { id: "r1", label: "R1", role: "MANAGED", x: 82, y: 22 },
      { id: "sw1", label: "SW1", role: "MANAGED", x: 82, y: 78 },
    ],
    links: [
      { from: "client", to: "controller", label: "GET / PATCH" },
      { from: "controller", to: "r1", label: "SOUTHBOUND" },
      { from: "controller", to: "sw1", label: "SOUTHBOUND" },
    ],
  },
  "ccna-branch-capstone": {
    nodes: [
      { id: "users", label: "USERS", role: "VLAN 10", x: 5, y: 18 },
      { id: "voice", label: "VOICE", role: "VLAN 20", x: 5, y: 82 },
      { id: "access", label: "SW-ACCESS", role: "EDGE", x: 28, y: 50 },
      { id: "dist", label: "SW-DIST", role: "L3 / STP", x: 52, y: 50 },
      { id: "wan", label: "R-WAN", role: "OSPF / NAT", x: 75, y: 50 },
      { id: "services", label: "SERVERS", role: "DHCP / NTP", x: 95, y: 20 },
      { id: "internet", label: "ISP", role: "OUTSIDE", x: 95, y: 80 },
    ],
    links: [
      { from: "users", to: "access", label: "ACCESS" },
      { from: "voice", to: "access", label: "ACCESS" },
      { from: "access", to: "dist", label: "TRUNK" },
      { from: "dist", to: "wan", label: "ROUTED" },
      { from: "wan", to: "services", label: "SERVICES" },
      { from: "wan", to: "internet", label: "NAT / ACL" },
    ],
  },
};

function defaultTopology(): Topology {
  return {
    nodes: [
      { id: "a", label: "NODE A", role: "SOURCE", x: 20, y: 50 },
      { id: "b", label: "NODE B", role: "DESTINATION", x: 80, y: 50 },
    ],
    links: [{ from: "a", to: "b" }],
  };
}

export function LabTopology({ slug, title }: { slug: string; title: string }) {
  const topology = topologies[slug] ?? defaultTopology();
  const plottedNodes = topology.nodes.map((node) => ({
    ...node,
    x: X_PADDING + (node.x / 100) * (VIEWBOX_WIDTH - X_PADDING * 2),
    y: Y_PADDING + (node.y / 100) * (VIEWBOX_HEIGHT - Y_PADDING * 2),
  }));
  const nodes = new Map(plottedNodes.map((node) => [node.id, node]));

  return (
    <div
      className="lab-topology"
      role="region"
      aria-label={`${title} topology diagram`}
      tabIndex={0}
    >
      <svg
        className="lab-topology-svg"
        viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
        role="img"
        aria-label={`${title} logical topology`}
      >
        <g className="lab-topology-links">
          {topology.links.map((link) => {
            const from = nodes.get(link.from);
            const to = nodes.get(link.to);
            if (!from || !to) return null;
            return (
              <line
                key={`${link.from}-${link.to}`}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
              />
            );
          })}
        </g>

        <g className="lab-topology-nodes">
          {plottedNodes.map((node) => (
            <g key={node.id} transform={`translate(${node.x} ${node.y})`}>
              <rect
                x={-NODE_WIDTH / 2}
                y={-NODE_HEIGHT / 2}
                width={NODE_WIDTH}
                height={NODE_HEIGHT}
                rx="9"
              />
              <circle cx={-NODE_WIDTH / 2 + 15} cy={-NODE_HEIGHT / 2 + 15} r="4" />
              <text className="lab-topology-node-label" y="-7">
                {node.label}
              </text>
              <text className="lab-topology-node-role" y="18">
                {node.role}
              </text>
            </g>
          ))}
        </g>

        <g className="lab-topology-labels">
          {topology.links.map((link) => {
            if (!link.label) return null;
            const from = nodes.get(link.from);
            const to = nodes.get(link.to);
            if (!from || !to) return null;
            const dx = to.x - from.x;
            const dy = to.y - from.y;
            const length = Math.hypot(dx, dy) || 1;
            const x = (from.x + to.x) / 2 - (dy / length) * 40;
            const y = (from.y + to.y) / 2 + (dx / length) * 40;
            const width = Math.max(78, link.label.length * 11 + 32);
            return (
              <g key={`${link.from}-${link.to}-label`} transform={`translate(${x} ${y})`}>
                <rect x={-width / 2} y="-14" width={width} height="28" rx="14" />
                <text>{link.label}</text>
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}
