export type GuideExample = {
  title: string;
  context: string;
  path: string[];
  evidence: string;
  takeaway: string;
};

const examples: Record<string, GuideExample> = {
  "network-components-topologies": {
    title: "Trace one packet across device roles",
    context:
      "PC-A is sending to a server on another IP network. Identify each device's job before choosing commands.",
    path: ["PC-A", "ACCESS SWITCH", "DEFAULT GATEWAY", "REMOTE SERVER"],
    evidence: `PC-A> tracert 198.51.100.10
  1    <1 ms    192.0.2.1
  2     2 ms    198.51.100.10`,
    takeaway:
      "The access switch forwards the local Ethernet frame. The default gateway routes the packet toward the remote network.",
  },
  "ethernet-cabling-interfaces": {
    title: "Separate physical symptoms from higher-layer faults",
    context:
      "A copper access link is up, but users report intermittent loss. Inspect negotiated state and interface counters.",
    path: ["PC-A", "COPPER LINK", "SW1 Gi1/0/1"],
    evidence: `SW1# show interfaces gigabitEthernet 1/0/1
GigabitEthernet1/0/1 is up, line protocol is up
  Full-duplex, 1000Mb/s
  0 input errors, 0 CRC, 0 late collision`,
    takeaway:
      "An up/up interface with clean counters makes a current physical-layer fault less likely; continue at the next layer without declaring the cable perfect forever.",
  },
  "tcp-udp-ipv4-subnetting": {
    title: "Calculate the subnet before selecting an address",
    context:
      "Place 192.0.2.130/26 in its correct network and identify the usable range.",
    path: ["192.0.2.130/26", "BLOCK SIZE 64", "NETWORK 192.0.2.128"],
    evidence: `Prefix:        /26
Mask:          255.255.255.192
Network:       192.0.2.128
Usable hosts:  192.0.2.129 - 192.0.2.190
Broadcast:     192.0.2.191`,
    takeaway:
      "A /26 advances in blocks of 64 addresses. Network and broadcast addresses are not assignable to ordinary IPv4 hosts.",
  },
  "ipv6-wireless-virtualization-switching": {
    title: "Read address scope before predicting reachability",
    context:
      "An IPv6-enabled router interface has both link-local and global unicast addresses.",
    path: ["HOST", "SWITCH", "R1 Gi0/0"],
    evidence: `R1# show ipv6 interface brief
GigabitEthernet0/0     [up/up]
    FE80::1
    2001:DB8:10::1`,
    takeaway:
      "FE80::1 is used only on the local link. 2001:DB8:10::1 is from the documentation prefix and represents a routable global-unicast-style lab address.",
  },
  "vlans-trunks-intervlan": {
    title: "Follow a frame across VLAN boundaries",
    context:
      "PC-10 and PC-20 are in different VLANs. A trunk carries both VLANs to a Layer 3 gateway.",
    path: ["PC-10", "ACCESS VLAN 10", "802.1Q TRUNK", "L3 GATEWAY", "VLAN 20"],
    evidence: `SW1# show interfaces trunk
Port      Mode   Encapsulation  Status    Native vlan
Gi0/1     on     802.1q         trunking  99

Port      Vlans allowed on trunk
Gi0/1     10,20,99`,
    takeaway:
      "The trunk transports multiple VLANs, but routing at the Layer 3 gateway is what permits communication between their IP subnets.",
  },
  "cdp-lldp-etherchannel": {
    title: "Verify that the bundle formed, not just its member links",
    context:
      "Two switch links should operate as one LACP EtherChannel.",
    path: ["SW1", "Po1: Gi0/1 + Gi0/2", "SW2"],
    evidence: `SW1# show etherchannel summary
Group  Port-channel  Protocol  Ports
1      Po1(SU)       LACP      Gi0/1(P) Gi0/2(P)`,
    takeaway:
      "SU indicates a Layer 2 port-channel that is in use, and P indicates each listed interface is bundled in the channel.",
  },
  "spanning-tree": {
    title: "Identify the root and each port's forwarding role",
    context:
      "Three switches have redundant Layer 2 links in VLAN 10.",
    path: ["SW1 ROOT", "SW2", "SW3", "ONE REDUNDANT PATH DISCARDS"],
    evidence: `SW2# show spanning-tree vlan 10
VLAN0010
  Root ID    Priority    24586
             Address     0011.2233.4400
Interface   Role Sts Cost
Gi0/1       Root FWD 4
Gi0/2       Altn DISC 4`,
    takeaway:
      "The root port is the switch's best path toward the root bridge. An alternate discarding port prevents a forwarding loop while retaining redundancy.",
  },
  "wireless-architectures-device-access": {
    title: "Separate management, control, and client-data paths",
    context:
      "A lightweight AP joins a wireless LAN controller while an administrator manages infrastructure securely.",
    path: ["WIRELESS CLIENT", "LIGHTWEIGHT AP", "CAPWAP", "WLC", "SSH ADMIN"],
    evidence: `Control path:  AP -- CAPWAP -- WLC
Client data:   centrally tunneled or locally switched
Management:    HTTPS or SSH; avoid Telnet for credentials`,
    takeaway:
      "CAPWAP is the AP-to-controller control connection. Client-data forwarding depends on the wireless design and AP mode.",
  },
  "routing-table-forwarding": {
    title: "Apply longest-prefix match before route-source preference",
    context:
      "The routing table contains a /24 and a more specific /32 for the destination.",
    path: ["192.0.2.25", "ROUTING TABLE LOOKUP", "MOST SPECIFIC MATCH"],
    evidence: `O  192.0.2.0/24  [110/20] via 10.0.0.2
S  192.0.2.25/32 [1/0] via 10.0.0.3

Destination 192.0.2.25 matches both routes.
Selected: 192.0.2.25/32 via 10.0.0.3`,
    takeaway:
      "Prefix length decides between different destination prefixes. Administrative distance compares competing routes to the same prefix.",
  },
  "static-routing-ipv4-ipv6": {
    title: "Install and verify a static route",
    context:
      "R1 reaches the documentation network 198.51.100.0/24 through next hop 192.0.2.2.",
    path: ["R1", "192.0.2.2", "198.51.100.0/24"],
    evidence: `R1(config)# ip route 198.51.100.0 255.255.255.0 192.0.2.2
R1# show ip route static
S  198.51.100.0/24 [1/0] via 192.0.2.2`,
    takeaway:
      "Verify that the route is installed and that the next hop is reachable; a configuration line alone does not prove end-to-end forwarding.",
  },
  "ospfv2-single-area": {
    title: "Verify neighbor state before expecting learned routes",
    context:
      "R1 and R2 share a broadcast Ethernet segment in area 0.",
    path: ["R1", "AREA 0 ETHERNET", "R2"],
    evidence: `R1# show ip ospf neighbor
Neighbor ID  Pri  State         Dead Time  Address     Interface
2.2.2.2        1  FULL/DR       00:00:36   10.0.0.2    Gi0/0`,
    takeaway:
      "FULL shows that the adjacency is complete. The DR label describes the neighbor's role on this broadcast segment.",
  },
  "first-hop-redundancy": {
    title: "Keep the host's gateway stable during device failure",
    context:
      "Two routers provide one virtual IPv4 default gateway to the same LAN.",
    path: ["HOST", "VIRTUAL GATEWAY", "ACTIVE ROUTER", "STANDBY ROUTER"],
    evidence: `R1# show standby brief
Interface  Grp  Pri  State   Active   Standby  Virtual IP
Gi0/0      10   110  Active  local    10.0.0.3 10.0.0.1`,
    takeaway:
      "The host uses the virtual address 10.0.0.1. The active router currently forwards for that group while the standby can take over.",
  },
  nat: {
    title: "Track the address before and after translation",
    context:
      "An inside host reaches an outside server through PAT on R1.",
    path: ["10.0.0.10:51514", "R1 PAT", "203.0.113.5:30001", "198.51.100.20:443"],
    evidence: `R1# show ip nat translations
Pro Inside global         Inside local       Outside local      Outside global
tcp 203.0.113.5:30001     10.0.0.10:51514    198.51.100.20:443  198.51.100.20:443`,
    takeaway:
      "PAT distinguishes simultaneous translations with transport-layer port numbers in addition to the translated address.",
  },
  "dhcp-dns-ntp": {
    title: "Verify addressing, naming, and time separately",
    context:
      "A client must obtain configuration, resolve a name, and maintain accurate time.",
    path: ["DHCP LEASE", "DNS LOOKUP", "NTP SYNCHRONIZATION"],
    evidence: `Address:         192.0.2.25/24
Default gateway: 192.0.2.1
DNS server:      192.0.2.53

R1# show ntp associations
  address         ref clock       st  when  poll reach  delay  offset
*~192.0.2.123     .GPS.            1    32    64   377  1.20   0.15`,
    takeaway:
      "A DHCP lease can deliver network parameters, DNS maps names to records, and NTP maintains a consistent clock. Test each service independently.",
  },
  "snmp-syslog-qos": {
    title: "Distinguish visibility from traffic treatment",
    context:
      "Operations needs device metrics, event messages, and a policy for congestion.",
    path: ["SNMP METRICS", "SYSLOG EVENTS", "QoS POLICY"],
    evidence: `R1# show policy-map interface gigabitEthernet 0/0
 Service-policy output: WAN-EDGE
  Class-map: VOICE
    1200 packets
    priority 1000 kbps`,
    takeaway:
      "SNMP exposes managed data, syslog reports events, and QoS classifies and treats traffic. None of these alone proves application health.",
  },
  "ssh-file-transfer": {
    title: "Confirm secure device management is enabled",
    context:
      "Administrators must use encrypted remote access to the router.",
    path: ["ADMIN", "SSH", "ROUTER VTY"],
    evidence: `R1# show ip ssh
SSH Enabled - version 2.0
Authentication timeout: 60 secs
Authentication retries: 2

R1# show running-config | section line vty
line vty 0 4
 transport input ssh
 login local`,
    takeaway:
      "SSH version 2 and VTY transport restrictions protect the management session. Authorization and account policy still require separate review.",
  },
  "threats-security-programs": {
    title: "Turn a threat statement into a risk decision",
    context:
      "An attacker may obtain a lost administrator laptop that stores network credentials.",
    path: ["ASSET", "THREAT", "VULNERABILITY", "CONTROL", "RESIDUAL RISK"],
    evidence: `Asset:          privileged network access
Threat:         theft of an administrator laptop
Vulnerability:  reusable credentials stored locally
Controls:       MFA, disk encryption, credential rotation
Review:         owner, due date, and residual risk`,
    takeaway:
      "A threat is a potential cause of harm; a vulnerability is a weakness. Controls reduce likelihood or impact but do not automatically eliminate risk.",
  },
  "device-access-aaa": {
    title: "Separate identity checking from allowed actions",
    context:
      "A network administrator signs in to a device through centralized AAA with a local emergency fallback.",
    path: ["ADMIN", "AUTHENTICATION", "AUTHORIZATION", "ACCOUNTING"],
    evidence: `Authentication: Who is this user?
Authorization:  What may this user do?
Accounting:     What did this user do, and when?

Fallback accounts must be protected, tested, and audited.`,
    takeaway:
      "AAA is three related functions, not three names for login. A fallback path must not become an unmonitored bypass.",
  },
  "acl-vpn": {
    title: "Check ACL logic in top-down order",
    context:
      "Users may reach an HTTPS service, while other traffic to the server subnet is denied.",
    path: ["SOURCE", "INGRESS INTERFACE", "ORDERED ACL", "DESTINATION"],
    evidence: `R1# show ip access-lists WEB-IN
Extended IP access list WEB-IN
 10 permit tcp 192.0.2.0 0.0.0.255 host 198.51.100.20 eq 443
 20 deny ip any 198.51.100.0 0.0.0.255

Verify the interface and direction separately.`,
    takeaway:
      "The first matching ACL entry decides the packet's result. A correct list applied to the wrong interface or direction is still an incorrect design.",
  },
  "l2-wireless-security": {
    title: "Build a DHCP snooping trust boundary",
    context:
      "Only the uplink toward the legitimate DHCP server should be trusted.",
    path: ["UNTRUSTED CLIENT PORTS", "ACCESS SWITCH", "TRUSTED DHCP UPLINK"],
    evidence: `SW1# show ip dhcp snooping
Switch DHCP snooping is enabled
DHCP snooping is configured on VLANs: 10

Interface        Trusted
Gi0/24           yes`,
    takeaway:
      "DHCP snooping trust is normally placed only on interfaces where legitimate server messages should arrive. Do not trust ordinary client-facing ports.",
  },
  "automation-controller-networks": {
    title: "Compare one-off commands with desired-state validation",
    context:
      "The same NTP policy must be applied consistently to fifty devices.",
    path: ["POLICY", "AUTOMATION", "DEVICE SET", "VALIDATION"],
    evidence: `Desired state:  approved NTP servers on every device
Input:          inventory + version-controlled policy
Execution:      idempotent change where needed
Validation:     compare observed state with desired state
Exceptions:     reviewed, owned, and time-limited`,
    takeaway:
      "Automation is not just faster typing. Its value comes from repeatability, validation, controlled change, and clear handling of exceptions.",
  },
  "sdn-architecture-apis": {
    title: "Read a resource through a REST API",
    context:
      "An authenticated client requests interface state from a controller over HTTPS.",
    path: ["API CLIENT", "NORTHBOUND HTTPS", "CONTROLLER", "MANAGED DEVICES"],
    evidence: `GET /api/v1/interfaces/42 HTTP/1.1
Accept: application/json

HTTP/1.1 200 OK
Content-Type: application/json

{"id":42,"name":"GigabitEthernet1","operStatus":"up"}`,
    takeaway:
      "The exact URI, schema, authentication method, and supported operations belong to the specific API contract; REST does not standardize a vendor's resource model.",
  },
  "ai-network-operations": {
    title: "Keep evidence and human approval around AI output",
    context:
      "An AI assistant proposes a cause for rising interface discards.",
    path: ["TELEMETRY", "AI HYPOTHESIS", "ENGINEER VALIDATION", "CONTROLLED CHANGE"],
    evidence: `Observed:       output discards increased after traffic growth
AI suggestion:  congestion may be present
Validate with:  counters, queue policy, utilization, change history
Action:         engineer-approved test and rollback plan`,
    takeaway:
      "An AI suggestion is a hypothesis, not device evidence. Validate inputs, permissions, impact, and rollback before changing the network.",
  },
  "ansible-terraform-json": {
    title: "Recognize structured data and desired state",
    context:
      "A tool reads interface data expressed as JSON before comparing it with intended configuration.",
    path: ["SOURCE DATA", "JSON PARSE", "DESIRED STATE", "PLAN / APPLY", "VERIFY"],
    evidence: `{
  "interface": {
    "name": "GigabitEthernet1",
    "enabled": true,
    "mtu": 1500
  }
}`,
    takeaway:
      "JSON contains objects, keys, values, and other data types. Ansible and Terraform have different operating models; neither is defined by JSON alone.",
  },
};

const fallback: GuideExample = {
  title: "Collect evidence before changing configuration",
  context:
    "State the expected behavior, observe the current state, make one justified change, and verify the result.",
  path: ["EXPECTED STATE", "OBSERVED STATE", "CHANGE", "VERIFICATION"],
  evidence: `1. Define the expected result.
2. Record current evidence.
3. Change only what the evidence supports.
4. Repeat the same verification test.`,
  takeaway:
    "A configuration command is an action. Verification is separate evidence that the intended operational state exists.",
};

export function getGuideExample(slug: string): GuideExample {
  return examples[slug] ?? fallback;
}
