export type Domain = {
  id: string;
  code: string;
  title: string;
  titleZh: string;
  weight: number;
  color: string;
  description: string;
  descriptionZh: string;
};

export type GuideFact = {
  heading: string;
  headingZh: string;
  body: string;
  bodyZh: string;
};

export type Guide = {
  slug: string;
  domain: string;
  topicCode: string;
  title: string;
  titleZh: string;
  summary: string;
  summaryZh: string;
  minutes: number;
  level: "Beginner" | "Intermediate";
  tags: string[];
  facts: GuideFact[];
};

export type Problem = {
  slug: string;
  number: number;
  guideSlug: string;
  domain: string;
  topicCode: string;
  title: string;
  titleZh: string;
  difficulty: "Easy" | "Medium" | "Hard";
  skill: string;
  skillZh: string;
  prompt: string;
  promptZh: string;
  options: string[];
  optionsZh: string[];
  answerIndex: number;
  explanation: string;
  explanationZh: string;
  hints: string[];
  hintsZh: string[];
  xp: number;
};

export type LabRule = {
  label: string;
  labelZh: string;
  pattern: string;
};

export type Lab = {
  slug: string;
  number: string;
  domain: string;
  topicCode: string;
  title: string;
  titleZh: string;
  summary: string;
  summaryZh: string;
  duration: number;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  devices: string[];
  xp: number;
  guideSlug: string;
  objectives: string[];
  objectivesZh: string[];
  steps: string[];
  stepsZh: string[];
  commands: string[];
  rules: LabRule[];
  scenario: string;
  challenge: string;
  requirements: string[];
  reflectionQuestions: string[];
};

export const certificationTracks = [
  {
    id: "ccna",
    title: "CCNA",
    subtitle: "Associate",
    subtitleZh: "助理級",
    status: "active",
    description: "Build a complete networking foundation across six exam domains.",
    descriptionZh: "透過六大考試範疇建立完整網絡基礎。",
  },
  {
    id: "ccnp-enterprise",
    title: "CCNP Enterprise",
    subtitle: "Professional",
    subtitleZh: "專業級",
    status: "planned",
    description: "Advance into enterprise architecture, services, security, and automation.",
    descriptionZh: "深入企業架構、服務、安全與自動化。",
  },
  {
    id: "ccie-enterprise",
    title: "CCIE Enterprise Infrastructure",
    subtitle: "Expert",
    subtitleZh: "專家級",
    status: "planned",
    description: "A future expert track for design, deployment, operations, and troubleshooting practice.",
    descriptionZh: "準備專家級設計、部署、營運與故障排解。",
  },
];

export const domains: Domain[] = [
  { id: "fundamentals", code: "1.0", title: "Network Fundamentals", titleZh: "網絡基礎", weight: 20, color: "#42e5b0", description: "Devices, topologies, cabling, IP, wireless, virtualization, and switching.", descriptionZh: "設備、拓撲、線纜、IP、無線、虛擬化與交換概念。" },
  { id: "access", code: "2.0", title: "Network Access", titleZh: "網絡存取", weight: 20, color: "#3fc8ff", description: "VLANs, trunks, discovery, EtherChannel, STP, wireless, and management.", descriptionZh: "VLAN、Trunk、探索協定、EtherChannel、STP、無線及管理。" },
  { id: "connectivity", code: "3.0", title: "IP Connectivity", titleZh: "IP 連通性", weight: 25, color: "#7c8cff", description: "Routing decisions, static routes, OSPF, and first-hop redundancy.", descriptionZh: "路由決策、靜態路由、OSPF 及第一跳備援。" },
  { id: "services", code: "4.0", title: "IP Services", titleZh: "IP 服務", weight: 10, color: "#f4b860", description: "NAT, NTP, DHCP, DNS, monitoring, QoS, SSH, and file transfer.", descriptionZh: "NAT、NTP、DHCP、DNS、監控、QoS、SSH 及檔案傳輸。" },
  { id: "security", code: "5.0", title: "Security Fundamentals", titleZh: "安全基礎", weight: 15, color: "#ff718b", description: "Threats, access control, VPNs, ACLs, Layer 2 and wireless security.", descriptionZh: "威脅、存取控制、VPN、ACL、第二層與無線安全。" },
  { id: "automation", code: "6.0", title: "Automation & Programmability", titleZh: "自動化與可程式化", weight: 10, color: "#b18cff", description: "Controllers, software-defined networks, APIs, AI, JSON, and IaC.", descriptionZh: "控制器、軟件定義網絡、API、AI、JSON 與基礎設施即程式碼。" },
];

type FactRow = [string, string, string, string];
type GuideRow = [
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string[],
  FactRow[],
];

const guideRows: GuideRow[] = [
  ["network-components-topologies", "fundamentals", "1.1–1.2", "Components & Topologies", "組件與拓撲", "Understand what network components do and where campus, data-center, WAN, and SOHO designs fit.", "了解網絡組件的功能，以及園區、數據中心、WAN 與 SOHO 設計的用途。", ["routers", "switches", "topology"], [
    ["Forwarding roles", "轉送角色", "Routers choose Layer 3 paths; switches forward frames inside Layer 2 domains; firewalls enforce security policy.", "路由器選擇第三層路徑；交換器在第二層網域轉送幀；防火牆執行安全政策。"],
    ["Campus layers", "園區層次", "Two-tier designs collapse core and distribution; three-tier designs separate access, distribution, and core.", "雙層設計合併核心與匯聚層；三層設計分開接入、匯聚及核心層。"],
    ["Modern fabrics", "現代網絡結構", "Spine-leaf connects every leaf to every spine to provide predictable east-west paths.", "Spine-leaf 讓每個 leaf 連接所有 spine，提供可預測的東西向路徑。"],
  ]],
  ["ethernet-cabling-interfaces", "fundamentals", "1.3–1.4", "Ethernet, Cabling & Interfaces", "乙太網、線纜與介面", "Compare copper and fiber links, then diagnose speed, duplex, error, and physical-layer symptoms.", "比較銅線與光纖，並診斷速度、雙工、錯誤與實體層問題。", ["ethernet", "fiber", "troubleshooting"], [
    ["Media choice", "媒體選擇", "Copper is cost-effective for short access links; fiber reaches farther and resists electromagnetic interference.", "銅線適合短距離接入；光纖支援更長距離並抵抗電磁干擾。"],
    ["Duplex mismatch", "雙工不匹配", "A duplex mismatch commonly produces late collisions, input errors, and poor throughput on one side.", "雙工不匹配通常會在一端造成延遲碰撞、輸入錯誤及低吞吐量。"],
    ["Read together", "整體判讀", "Interface state, line protocol, CRC errors, drops, speed, and duplex should be read together.", "應同時檢查介面狀態、線路協定、CRC 錯誤、丟棄、速度及雙工。"],
  ]],
  ["tcp-udp-ipv4-subnetting", "fundamentals", "1.5–1.7", "TCP, UDP & IPv4 Subnetting", "TCP、UDP 與 IPv4 子網劃分", "Choose transport behavior, calculate IPv4 networks, and recognize public, private, host, and broadcast addresses.", "選擇傳輸層行為、計算 IPv4 網絡，並識別公有、私有、主機與廣播地址。", ["tcp", "udp", "ipv4", "subnetting"], [
    ["Transport trade-off", "傳輸取捨", "TCP adds sequencing, acknowledgements, and recovery; UDP favors lower overhead and application-controlled reliability.", "TCP 加入排序、確認與復原；UDP 著重較低開銷及由應用程式控制可靠性。"],
    ["Prefix math", "前綴計算", "A /27 leaves five host bits, giving 32 addresses and 30 usable host addresses per subnet.", "/27 保留五個主機位元，每個子網有 32 個地址及 30 個可用主機地址。"],
    ["Private space", "私有地址空間", "RFC 1918 private ranges are 10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16.", "RFC 1918 私有範圍為 10.0.0.0/8、172.16.0.0/12 及 192.168.0.0/16。"],
  ]],
  ["ipv6-wireless-virtualization-switching", "fundamentals", "1.8–1.13", "IPv6, Wireless & Switching Essentials", "IPv6、無線與交換基礎", "Build a compact model of IPv6 types, Wi-Fi principles, virtualization, and Layer 2 forwarding.", "建立 IPv6 類型、Wi-Fi 原理、虛擬化及第二層轉送的知識模型。", ["ipv6", "wireless", "virtualization", "switching"], [
    ["IPv6 scope", "IPv6 範圍", "An IPv6-enabled interface normally configures a link-local address for communication on its local link; a global unicast address can be routed beyond that link.", "每個 IPv6 介面都有 link-local 地址；global unicast 地址可在本地鏈路以外路由。"],
    ["Channel planning", "頻道規劃", "With 20 MHz channels in regulatory domains that permit channels 1 through 11, 2.4 GHz Wi-Fi commonly uses channels 1, 6, and 11 to avoid channel overlap.", "在 2.4 GHz Wi-Fi 中，常用 1、6、11 頻道以避免重疊。"],
    ["MAC learning", "MAC 學習", "A switch learns source MAC addresses and floods unknown unicast frames until the destination is known.", "交換器從來源 MAC 地址學習；目的地未知時會泛洪單播幀。"],
  ]],
  ["vlans-trunks-intervlan", "access", "2.1–2.2", "VLANs, Trunks & Inter-VLAN Routing", "VLAN、Trunk 與 VLAN 間路由", "Segment a switched network, carry multiple VLANs, and restore connectivity between broadcast domains.", "分割交換網絡、承載多個 VLAN，並恢復不同廣播網域之間的連通性。", ["vlan", "802.1q", "inter-vlan"], [
    ["Access ports", "Access 埠", "An access port assigns ordinary untagged endpoint traffic to one data VLAN. On Cisco switches, it can also advertise a separate voice VLAN to an attached IP phone.", "Access 埠承載一個資料 VLAN，並向終端傳送一般乙太網幀。"],
    ["802.1Q trunks", "802.1Q Trunk", "A trunk tags most VLANs with 802.1Q; native VLAN traffic is untagged by default.", "Trunk 以 802.1Q 標記大部分 VLAN；native VLAN 流量預設不加標籤。"],
    ["Layer 3 boundary", "第三層邊界", "Inter-VLAN traffic needs router subinterfaces or switched virtual interfaces on a Layer 3 switch.", "VLAN 之間的流量需要路由器子介面，或第三層交換器上的 SVI。"],
  ]],
  ["cdp-lldp-etherchannel", "access", "2.3–2.4", "Discovery & EtherChannel", "探索協定與 EtherChannel", "Discover adjacent devices and bundle parallel links with standards-based LACP.", "探索相鄰設備，並使用標準 LACP 綑綁平行連線。", ["cdp", "lldp", "lacp"], [
    ["Neighbor discovery", "鄰居探索", "CDP is Cisco-proprietary; LLDP is vendor-neutral. Both reveal directly connected neighbors.", "CDP 為 Cisco 專有；LLDP 為跨廠商標準。兩者均可顯示直連鄰居。"],
    ["LACP modes", "LACP 模式", "LACP forms when at least one side is active; passive waits for received LACP messages.", "只要至少一端為 active，LACP 便可形成；passive 會等待 LACP 訊息。"],
    ["Consistency", "一致性", "Member links must match key settings such as speed, duplex, access VLAN, or trunk parameters.", "成員連線的速度、雙工、access VLAN 或 trunk 參數等關鍵設定必須一致。"],
  ]],
  ["spanning-tree", "access", "2.5", "Rapid PVST+ & Loop Protection", "Rapid PVST+ 與迴路保護", "Predict root selection, port roles and states, and place edge protections correctly.", "預測根橋選擇、埠角色與狀態，並正確部署邊緣保護。", ["stp", "rstp", "bpdu-guard"], [
    ["Root election", "根橋選舉", "The lowest bridge ID wins; bridge priority is compared before MAC address.", "bridge ID 最低者勝出；先比較 bridge priority，再比較 MAC 地址。"],
    ["Best path", "最佳路徑", "Each non-root switch selects one root port with the lowest total path cost toward the root.", "每台非根交換器選擇一個到根橋總路徑成本最低的 root port。"],
    ["Edge safety", "邊緣安全", "PortFast speeds endpoint access; BPDU Guard disables a protected edge port that receives BPDUs.", "PortFast 加快終端接入；受保護的邊緣埠收到 BPDU 時，BPDU Guard 會將其停用。"],
  ]],
  ["wireless-architectures-device-access", "access", "2.6–2.9", "Wireless Architecture & Device Access", "無線架構與設備存取", "Trace centralized wireless traffic and choose secure network-device management methods.", "追蹤集中式無線流量，並選擇安全的網絡設備管理方式。", ["wlc", "capwap", "ssh", "aaa"], [
    ["Centralized control", "集中控制", "A lightweight AP uses CAPWAP for its control connection to a wireless LAN controller. Client data may be centrally tunneled or locally switched, depending on the design and AP mode.", "輕量級 AP 使用 CAPWAP 建立到無線 LAN 控制器的控制及資料隧道。"],
    ["Port purpose", "埠用途", "AP and controller connections may need access, trunk, or link aggregation based on the design.", "AP 與控制器連線會按設計需要使用 access、trunk 或鏈路聚合。"],
    ["Secure management", "安全管理", "SSH and HTTPS protect management traffic; Telnet and HTTP do not encrypt it.", "SSH 與 HTTPS 保護管理流量；Telnet 與 HTTP 不會加密管理流量。"],
  ]],
  ["routing-table-forwarding", "connectivity", "3.1–3.2", "Routing Tables & Forwarding Decisions", "路由表與轉送決策", "Read every route field and apply longest-prefix match, administrative distance, and metric in order.", "讀懂路由欄位，並依序套用最長前綴匹配、管理距離與度量值。", ["routing-table", "longest-prefix", "administrative-distance"], [
    ["Longest prefix", "最長前綴", "A router first selects the most specific matching prefix, regardless of source administrative distance.", "路由器先選擇最精確的匹配前綴，不受來源管理距離影響。"],
    ["Route source", "路由來源", "Administrative distance compares routes to the same prefix learned from different sources.", "管理距離用於比較從不同來源學到、前綴相同的路由。"],
    ["Protocol choice", "協定內選擇", "A routing protocol's metric chooses among that protocol's routes to the same prefix.", "同一協定有多條到相同前綴的路由時，以該協定的度量值選擇。"],
  ]],
  ["static-routing-ipv4-ipv6", "connectivity", "3.3", "IPv4 & IPv6 Static Routing", "IPv4 與 IPv6 靜態路由", "Configure network, host, default, and floating static routes with dependable next-hop choices.", "使用可靠的下一跳選擇，設定網絡、主機、預設與浮動靜態路由。", ["static-route", "default-route", "floating-static"], [
    ["Default route", "預設路由", "An IPv4 default route uses 0.0.0.0/0; an IPv6 default route uses ::/0.", "IPv4 預設路由使用 0.0.0.0/0；IPv6 預設路由使用 ::/0。"],
    ["Recursive lookup", "遞迴查詢", "A next-hop-only static route needs a recursive lookup to resolve its exit interface.", "只指定下一跳的靜態路由需要遞迴查詢以解析出口介面。"],
    ["Backup path", "備援路徑", "A floating static route uses a higher administrative distance than the preferred route.", "浮動靜態路由使用比首選路由更高的管理距離。"],
  ]],
  ["ospfv2-single-area", "connectivity", "3.4", "Single-Area OSPFv2", "單區域 OSPFv2", "Form neighbors, control router IDs, and understand broadcast and point-to-point behavior.", "建立鄰居、控制 router ID，並理解廣播與點對點行為。", ["ospf", "neighbor", "dr-bdr"], [
    ["Neighbor requirements", "鄰居條件", "OSPF neighbors on a link must agree on parameters including area ID, hello/dead timers, and authentication. Network type and IP subnet design also affect adjacency behavior.", "OSPF 鄰居需要相同區域、計時器、網絡類型及相容驗證。"],
    ["Router ID", "Router ID", "A manually configured router ID takes precedence over loopback and physical interface addresses.", "手動設定的 router ID 優先於 loopback 及實體介面地址。"],
    ["DR and BDR", "DR 與 BDR", "Broadcast multiaccess segments elect a DR and BDR; point-to-point links do not.", "廣播多重存取網段會選出 DR 與 BDR；點對點連線則不會。"],
  ]],
  ["first-hop-redundancy", "connectivity", "3.5", "First-Hop Redundancy Concepts", "第一跳備援概念", "Explain how a shared virtual gateway keeps hosts connected when a physical gateway fails.", "解釋共享虛擬閘道如何在實體閘道失效時維持主機連線。", ["fhrp", "hsrp", "gateway"], [
    ["Virtual gateway", "虛擬閘道", "Hosts use one virtual IP and MAC while routers coordinate active and standby roles.", "主機使用一個虛擬 IP 及 MAC，多台路由器協調 active 與 standby 角色。"],
    ["Failure recovery", "故障復原", "When the active router fails, a standby assumes forwarding for the virtual gateway.", "active 路由器失效時，standby 會接管虛擬閘道的轉送工作。"],
    ["Host simplicity", "主機簡化", "The endpoint keeps the same default gateway during a router failure.", "路由器故障期間，終端仍使用相同預設閘道。"],
  ]],
  ["nat", "services", "4.1", "Network Address Translation", "網絡地址轉換", "Trace inside local, inside global, static, dynamic pool, and overload behavior.", "追蹤 inside local、inside global、靜態、動態地址池及 overload 行為。", ["nat", "pat", "inside-local"], [
    ["Address roles", "地址角色", "Inside local is the internal address; inside global is how that host appears outside.", "inside local 是內部地址；inside global 是主機在外部網絡所呈現的地址。"],
    ["Static mapping", "靜態映射", "Static NAT creates a permanent one-to-one inside-local to inside-global mapping.", "靜態 NAT 在 inside local 與 inside global 之間建立永久一對一映射。"],
    ["Overload", "Overload", "PAT lets many hosts share one global address by distinguishing flows with ports.", "PAT 透過埠號區分流量，讓多台主機共享一個 global 地址。"],
  ]],
  ["dhcp-dns-ntp", "services", "4.2–4.3, 4.6", "DHCP, DNS & NTP", "DHCP、DNS 與 NTP", "Connect addressing, naming, and time synchronization to reliable operations.", "把地址分配、名稱解析與時間同步連接到可靠網絡營運。", ["dhcp", "dns", "ntp"], [
    ["Address workflow", "地址流程", "DHCP commonly follows Discover, Offer, Request, and Acknowledgement for initial allocation.", "DHCP 初次分配地址時通常依序使用 Discover、Offer、Request 及 Acknowledgement。"],
    ["Relay", "中繼", "A DHCP relay forwards client broadcasts as unicast to a server on another subnet.", "DHCP relay 把用戶端廣播以單播轉送到另一子網的伺服器。"],
    ["Accurate time", "準確時間", "NTP gives logs and distributed troubleshooting a consistent timeline, and accurate time supports time-dependent security validation.", "NTP 為日誌、憑證及分散式故障排解提供一致時間線。"],
  ]],
  ["snmp-syslog-qos", "services", "4.4–4.7", "SNMP, Syslog & QoS", "SNMP、Syslog 與 QoS", "Monitor state, centralize events, and describe traffic classification and treatment.", "監控狀態、集中事件，並說明流量分類與處理。", ["snmp", "syslog", "qos"], [
    ["Operational visibility", "營運可視性", "SNMP retrieves or receives device state; syslog records timestamped events by severity.", "SNMP 取得或接收設備狀態；syslog 按嚴重程度記錄帶時間戳的事件。"],
    ["Mark early", "及早標記", "A trusted boundary should classify and mark traffic as close to its source as practical.", "可信邊界應盡量靠近來源分類及標記流量。"],
    ["Police versus shape", "管制與整形", "Policing drops or remarks excess traffic; shaping buffers excess traffic for later.", "管制會丟棄或重新標記超額流量；整形則緩衝並稍後傳送。"],
  ]],
  ["ssh-file-transfer", "services", "4.8–4.9", "Secure Remote Access & File Transfer", "安全遙距存取與檔案傳輸", "Harden SSH access and choose TFTP or FTP with clear trade-offs.", "強化 SSH 存取，並在了解取捨下選擇 TFTP 或 FTP。", ["ssh", "tftp", "ftp"], [
    ["SSH prerequisites", "SSH 先決條件", "IOS SSH setup needs a hostname, domain, RSA keys, a user, and VTY login settings.", "IOS SSH 設定需要 hostname、domain、RSA 金鑰、使用者及 VTY 登入設定。"],
    ["Restrict transport", "限制傳輸", "The VTY command transport input ssh prevents inbound Telnet.", "VTY 指令 transport input ssh 會阻止入站 Telnet。"],
    ["Transfer trade-off", "傳輸取捨", "TFTP is simple and uses UDP; FTP uses TCP and authenticates but is not encrypted by default.", "TFTP 簡單並使用 UDP；FTP 使用 TCP 且有驗證，但預設不加密。"],
  ]],
  ["threats-security-programs", "security", "5.1–5.2", "Threats, Risk & Security Programs", "威脅、風險與安全計劃", "Separate threats, vulnerabilities, exploits, and mitigations, including people and physical controls.", "區分威脅、漏洞、利用與緩解，並納入人員及實體控制。", ["threat", "vulnerability", "mitigation"], [
    ["Terms matter", "術語很重要", "A threat may exploit a vulnerability; a mitigation reduces likelihood or impact.", "威脅可能利用漏洞；緩解措施降低可能性或影響。"],
    ["Defense in depth", "縱深防禦", "Layered preventive, detective, and corrective controls reduce reliance on one safeguard.", "分層的預防、偵測及修正控制，減少對單一保護措施的依賴。"],
    ["People and places", "人員與場所", "Awareness, training, least privilege, and physical access are part of network security.", "安全意識、培訓、最小權限及實體存取均屬網絡安全一部分。"],
  ]],
  ["device-access-aaa", "security", "5.3–5.4, 5.8", "Device Access & AAA", "設備存取與 AAA", "Protect management access and distinguish authentication, authorization, and accounting.", "保護管理存取，並區分驗證、授權與記帳。", ["password", "aaa", "mfa"], [
    ["AAA sequence", "AAA 次序", "Authentication proves identity, authorization controls actions, and accounting records activity.", "驗證證明身份；授權控制操作；記帳記錄活動。"],
    ["Password protection", "密碼保護", "Use secret-style credentials, strong policy, least privilege, and MFA where supported.", "應使用 secret 類憑證、強密碼政策、最小權限，並在支援時使用 MFA。"],
    ["Central control", "集中控制", "RADIUS and TACACS+ centralize identity policy; TACACS+ can separate command authorization.", "RADIUS 與 TACACS+ 集中身份政策；TACACS+ 可分開處理指令授權。"],
  ]],
  ["acl-vpn", "security", "5.5–5.6", "VPNs & Access Control Lists", "VPN 與存取控制清單", "Place ACLs deliberately and explain how IPsec protects traffic.", "有策略地部署 ACL，並解釋 IPsec 如何保護流量。", ["acl", "ipsec", "vpn"], [
    ["First match", "首次匹配", "ACL entries run top down; the first match wins and an implicit deny follows the final entry.", "ACL 從上至下處理；首次匹配即生效，最後一項之後有隱含拒絕。"],
    ["Placement", "放置位置", "Extended ACLs usually sit near the source; standard ACLs usually sit near the destination.", "延伸 ACL 通常靠近來源；標準 ACL 通常靠近目的地。"],
    ["IPsec purpose", "IPsec 用途", "IPsec can provide confidentiality, integrity, authentication, and anti-replay protection.", "IPsec 可提供機密性、完整性、驗證及防重播保護。"],
  ]],
  ["l2-wireless-security", "security", "5.7, 5.9–5.10", "Layer 2 & Wireless Security", "第二層與無線安全", "Stop campus attacks with port security, DHCP snooping, DAI, and modern WLAN protection.", "以 port security、DHCP snooping、DAI 及現代 WLAN 保護阻止園區攻擊。", ["port-security", "dhcp-snooping", "wpa3"], [
    ["Trust boundary", "信任邊界", "DHCP snooping trusts server-facing ports and builds a binding table from valid leases.", "DHCP snooping 信任伺服器方向的埠，並由有效租約建立 binding table。"],
    ["ARP validation", "ARP 驗證", "DAI checks ARP messages against trusted data such as DHCP snooping bindings.", "DAI 以 DHCP snooping binding 等可信資料檢查 ARP 訊息。"],
    ["Wireless protection", "無線保護", "WPA2 uses AES-based CCMP; WPA3 strengthens authentication and resists offline guessing.", "WPA2 使用基於 AES 的 CCMP；WPA3 強化驗證及抵抗離線猜測。"],
  ]],
  ["automation-controller-networks", "automation", "6.1–6.2", "Automation & Controller-Based Networks", "自動化與控制器網絡", "Compare box-by-box work with centralized policy, telemetry, and repeatable automation.", "比較逐台設備操作與集中政策、遙測及可重複自動化。", ["automation", "controller", "telemetry"], [
    ["Repeatability", "可重複性", "Automation makes intended state repeatable, reducing manual variation and configuration drift.", "自動化讓預期狀態可重複，減少人手差異與設定漂移。"],
    ["Controller role", "控制器角色", "A controller centralizes policy and intelligence while devices still forward traffic.", "控制器集中政策與智能，而設備仍負責轉送流量。"],
    ["Closed loop", "閉環", "Telemetry reveals actual state so automation can compare it with intent and correct drift.", "遙測揭示實際狀態，讓自動化與預期狀態比較並修正漂移。"],
  ]],
  ["sdn-architecture-apis", "automation", "6.3, 6.5", "SDN Architecture & REST APIs", "SDN 架構與 REST API", "Connect overlays, underlays, control and data planes, API direction, and REST operations.", "連接 overlay、underlay、控制與資料平面、API 方向及 REST 操作。", ["sdn", "rest", "api"], [
    ["Planes", "平面", "The control plane builds forwarding knowledge; the data plane uses it to forward packets.", "控制平面建立轉送知識；資料平面使用該知識轉送封包。"],
    ["API direction", "API 方向", "Northbound APIs serve applications; southbound APIs communicate with infrastructure.", "northbound API 服務應用程式；southbound API 與基礎設施通訊。"],
    ["REST verbs", "REST 動詞", "GET retrieves a representation, POST submits data for resource-specific processing, PUT creates or replaces the state at a target URI, PATCH applies a partial modification, and DELETE requests removal.", "GET 讀取、POST 建立、PUT 取代、PATCH 局部更新、DELETE 移除。"],
  ]],
  ["ai-network-operations", "automation", "6.4", "AI in Network Operations", "網絡營運中的 AI", "Separate generative and predictive uses, then place engineering guardrails around AI.", "區分生成式與預測式用途，並為 AI 設置工程護欄。", ["ai", "machine-learning", "operations"], [
    ["Predictive AI", "預測式 AI", "Predictive models use historical telemetry to forecast anomalies, capacity, or failure risk.", "預測模型使用歷史遙測預測異常、容量或故障風險。"],
    ["Generative AI", "生成式 AI", "Generative systems can summarize incidents, draft configurations, and explain telemetry.", "生成式系統可摘要事件、草擬設定及解釋遙測資料。"],
    ["Guardrails", "護欄", "Human review, scoped permissions, validation, and rollback are essential before AI-driven changes.", "AI 驅動變更前，必須具備人工審核、權限限制、驗證及回復。"],
  ]],
  ["ansible-terraform-json", "automation", "6.6–6.7", "Ansible, Terraform & JSON", "Ansible、Terraform 與 JSON", "Recognize configuration management, infrastructure as code, and JSON data structures.", "識別設定管理、基礎設施即程式碼及 JSON 資料結構。", ["ansible", "terraform", "json"], [
    ["Tool intent", "工具用途", "Ansible configures systems; Terraform manages infrastructure lifecycle from desired state.", "Ansible 設定系統；Terraform 由預期狀態管理基礎設施生命週期。"],
    ["Idempotence", "冪等性", "An idempotent operation repeats without extra unintended change after the target state is reached.", "冪等操作達到目標狀態後可重複執行，不會產生額外非預期變更。"],
    ["JSON structure", "JSON 結構", "JSON objects use key-value pairs, arrays use ordered values, and strings require double quotes.", "JSON 物件使用鍵值對，陣列使用有序值，而字串必須使用雙引號。"],
  ]],
];

export const guides: Guide[] = guideRows.map((row, index) => ({
  slug: row[0],
  domain: row[1],
  topicCode: row[2],
  title: row[3],
  titleZh: row[4],
  summary: row[5],
  summaryZh: row[6],
  tags: row[7],
  facts: row[8].map(([heading, headingZh, body, bodyZh]) => ({
    heading,
    headingZh,
    body,
    bodyZh,
  })),
  minutes: 16 + (index % 4) * 3,
  level: index < 4 ? "Beginner" : "Intermediate",
}));

const difficultyMeta = [
  { difficulty: "Easy" as const, suffix: "concept", title: "Core concept", titleZh: "核心概念", skill: "Recall", skillZh: "記憶", xp: 10 },
  { difficulty: "Medium" as const, suffix: "troubleshoot", title: "Troubleshoot", titleZh: "故障排解", skill: "Analysis", skillZh: "分析", xp: 20 },
  { difficulty: "Hard" as const, suffix: "apply", title: "Apply", titleZh: "應用", skill: "Scenario", skillZh: "情境", xp: 30 },
  { difficulty: "Medium" as const, suffix: "verify", title: "Verify", titleZh: "", skill: "Verification", skillZh: "", xp: 20 },
];

const generatedProblems = guides.flatMap((item, guideIndex) => {
  const variants = item.domain === "connectivity"
    ? [
        ...difficultyMeta,
        { difficulty: "Hard" as const, suffix: "diagnose", title: "Diagnose", titleZh: "", skill: "Troubleshooting", skillZh: "", xp: 30 },
      ]
    : difficultyMeta;

  return variants.map((meta, variantIndex) => {
    const factIndex = variantIndex % item.facts.length;
    const correct = item.facts[factIndex].body;
    const correctZh = item.facts[factIndex].bodyZh;
    const otherFacts = item.facts.filter((_, index) => index !== factIndex);
    const distractors = otherFacts.map((fact) => fact.body);
    const distractorsZh = otherFacts.map((fact) => fact.bodyZh);
    const generic = `The ${item.title.toLowerCase()} decision is made only from the hostname and never from protocol state.`;
    const genericZh = `${item.titleZh} 的決策只根據 hostname，絕不考慮協定狀態。`;
    const answerIndex = (guideIndex + variantIndex) % 4;
    const options = [...distractors, generic];
    const optionsZh = [...distractorsZh, genericZh];
    options.splice(answerIndex, 0, correct);
    optionsZh.splice(answerIndex, 0, correctZh);

    return {
      slug: `${item.slug}-${meta.suffix}`,
      number: 0,
      guideSlug: item.slug,
      domain: item.domain,
      topicCode: item.topicCode,
      title: `${meta.title}: ${item.title}`,
      titleZh: `${meta.titleZh}：${item.titleZh}`,
      difficulty: meta.difficulty,
      skill: meta.skill,
      skillZh: meta.skillZh,
      prompt: `Which statement is technically correct for “${item.facts[factIndex].heading}”?`,
      promptZh: "",
      options,
      optionsZh,
      answerIndex,
      explanation: `${correct} This is the key rule to retain. The linked guide shows how it connects to the wider topic.`,
      explanationZh: `${correctZh} 這是需要牢記的關鍵規則。連結指南會展示它與整個主題的關係。`,
      hints: [
        `Review “${item.facts[factIndex].heading}” in the linked guide.`,
        "Eliminate any answer that uses absolute language without a protocol rule.",
        "Choose the statement that matches device behavior, not merely a keyword.",
      ],
      hintsZh: [
        "",
        "先排除沒有協定依據、卻使用絕對字眼的答案。",
        "選擇符合設備實際行為的陳述，而非只包含關鍵字的答案。",
      ],
      xp: meta.xp,
    };
  });
});

export const problems: Problem[] = generatedProblems.map((problem, index) => ({
  ...problem,
  number: index + 1,
}));

type LabSeed = Omit<
  Lab,
  "number" | "scenario" | "challenge" | "requirements" | "reflectionQuestions"
>;
const labSeeds: LabSeed[] = [
  { slug: "subnet-a-branch-office", domain: "fundamentals", topicCode: "1.6", title: "Subnet a Branch Office", titleZh: "分割分公司子網", summary: "Create four efficient IPv4 subnets and verify end-to-end addressing.", summaryZh: "建立四個高效 IPv4 子網並驗證端到端定址。", duration: 35, difficulty: "Beginner", devices: ["2 Routers", "2 PCs"], xp: 60, guideSlug: "tcp-udp-ipv4-subnetting", objectives: ["Calculate /27 networks", "Configure router interfaces", "Verify local and remote reachability"], objectivesZh: ["計算 /27 網絡", "設定路由器介面", "驗證本地及遠端連通性"], steps: ["Calculate each network, host range, and broadcast address.", "Address routers and clients from the plan.", "Enable interfaces and add the minimum static routes.", "Ping between clients and capture verification output."], stepsZh: ["計算每個網絡、主機範圍及廣播地址。", "根據計劃設定路由器及用戶端地址。", "啟用介面並加入最少的靜態路由。", "在用戶端之間 ping 並擷取驗證輸出。"], commands: ["show ip interface brief", "show ip route", "ping 10.10.10.30"], rules: [{ label: "An interface is up/up", labelZh: "介面為 up/up", pattern: "up\\s+up" }, { label: "A /27 is present", labelZh: "存在 /27", pattern: "\\/27|255\\.255\\.255\\.224" }, { label: "Ping succeeds", labelZh: "Ping 成功", pattern: "Success rate is (80|100) percent|!!!!!" }] },
  { slug: "diagnose-an-ethernet-link", domain: "fundamentals", topicCode: "1.3–1.4", title: "Diagnose an Ethernet Link", titleZh: "診斷乙太網連線", summary: "Use interface state and counters to find a speed, duplex, or cabling fault.", summaryZh: "使用介面狀態及計數器找出速度、雙工或線纜故障。", duration: 30, difficulty: "Beginner", devices: ["2 Switches", "2 PCs"], xp: 50, guideSlug: "ethernet-cabling-interfaces", objectives: ["Read interface counters", "Identify a mismatch", "Verify a clean link"], objectivesZh: ["讀取介面計數器", "識別不匹配", "驗證連線正常"], steps: ["Introduce one intentional mismatch.", "Generate traffic.", "Inspect both sides with show interfaces.", "Correct the fault and confirm errors stop."], stepsZh: ["加入一個刻意的不匹配設定。", "產生流量。", "以 show interfaces 檢查兩端。", "修正故障並確認錯誤停止增加。"], commands: ["show interfaces gigabitEthernet 0/1", "show interfaces status"], rules: [{ label: "Interface is connected", labelZh: "介面已連接", pattern: "line protocol is up|connected" }, { label: "Duplex is visible", labelZh: "顯示雙工", pattern: "(Full|Half)-duplex|a-full|a-half" }, { label: "Counters are checked", labelZh: "已檢查計數器", pattern: "CRC|input errors|late collision" }] },
  { slug: "build-a-vlan-campus", domain: "access", topicCode: "2.1–2.2", title: "Build a VLAN Campus", titleZh: "建立 VLAN 園區網絡", summary: "Create user and voice VLANs, trunk switches, and restore inter-VLAN reachability.", summaryZh: "建立使用者及語音 VLAN、連接 trunk，並恢復 VLAN 間連通性。", duration: 55, difficulty: "Intermediate", devices: ["2 Switches", "1 Router", "4 PCs"], xp: 90, guideSlug: "vlans-trunks-intervlan", objectives: ["Create VLANs 10 and 20", "Verify an 802.1Q trunk", "Configure router-on-a-stick"], objectivesZh: ["建立 VLAN 10 及 20", "驗證 802.1Q trunk", "設定 router-on-a-stick"], steps: ["Create and name VLANs.", "Assign endpoint access ports.", "Configure the inter-switch trunk and native VLAN.", "Configure router subinterfaces and test."], stepsZh: ["建立並命名 VLAN。", "分配終端 access 埠。", "設定交換器間 trunk 及 native VLAN。", "設定路由器子介面並測試。"], commands: ["show vlan brief", "show interfaces trunk", "show ip interface brief"], rules: [{ label: "VLAN 10 exists", labelZh: "VLAN 10 存在", pattern: "10\\s+\\w+" }, { label: "VLAN 20 exists", labelZh: "VLAN 20 存在", pattern: "20\\s+\\w+" }, { label: "A trunk is forwarding", labelZh: "Trunk 正在轉送", pattern: "trunking|Vlans allowed on trunk" }] },
  { slug: "harden-spanning-tree", domain: "access", topicCode: "2.5", title: "Harden Spanning Tree", titleZh: "強化生成樹", summary: "Choose the root bridge and protect endpoint ports from accidental loops.", summaryZh: "選擇根橋，並保護終端埠免受意外迴路影響。", duration: 40, difficulty: "Intermediate", devices: ["3 Switches", "2 PCs"], xp: 80, guideSlug: "spanning-tree", objectives: ["Predict root and blocked ports", "Set primary and secondary roots", "Apply PortFast and BPDU Guard"], objectivesZh: ["預測根橋及阻塞埠", "設定主要及次要根橋", "套用 PortFast 及 BPDU Guard"], steps: ["Cable a redundant triangle.", "Record the initial root and roles.", "Make SW1 primary and SW2 secondary.", "Protect endpoint ports only."], stepsZh: ["連接冗餘三角形。", "記錄初始根橋及角色。", "把 SW1 設為 primary、SW2 設為 secondary。", "只保護終端埠。"], commands: ["show spanning-tree vlan 10", "show spanning-tree summary"], rules: [{ label: "Root information is present", labelZh: "存在根橋資料", pattern: "This bridge is the root|Root ID" }, { label: "PortFast is enabled", labelZh: "已啟用 PortFast", pattern: "PortFast|edge" }, { label: "BPDU Guard is enabled", labelZh: "已啟用 BPDU Guard", pattern: "BPDU Guard|bpduguard" }] },
  { slug: "static-routing-rescue", domain: "connectivity", topicCode: "3.3", title: "Static Routing Rescue", titleZh: "靜態路由救援", summary: "Repair missing, default, host, and floating routes in a three-router topology.", summaryZh: "在三路由器拓撲中修復遺漏、預設、主機及浮動路由。", duration: 50, difficulty: "Intermediate", devices: ["3 Routers", "2 PCs"], xp: 90, guideSlug: "static-routing-ipv4-ipv6", objectives: ["Interpret routing tables", "Add IPv4 and IPv6 static routes", "Build a floating backup"], objectivesZh: ["解讀路由表", "加入 IPv4 及 IPv6 靜態路由", "建立浮動備援"], steps: ["Inspect broken paths first.", "Add the minimum routes.", "Add a higher-AD floating route.", "Shut the preferred link and verify failover."], stepsZh: ["先檢查損壞路徑。", "加入最少的路由。", "加入較高 AD 的浮動路由。", "關閉首選連線並驗證故障轉移。"], commands: ["show ip route", "show ipv6 route", "traceroute 172.16.30.10"], rules: [{ label: "A static IPv4 route exists", labelZh: "存在靜態 IPv4 路由", pattern: "(^|\\n)S\\*?\\s" }, { label: "An IPv6 static route exists", labelZh: "存在 IPv6 靜態路由", pattern: "(^|\\n)S\\s+.*\\/" }, { label: "A default gateway is set", labelZh: "已設定預設閘道", pattern: "Gateway of last resort is" }] },
  { slug: "form-ospf-neighbors", domain: "connectivity", topicCode: "3.4", title: "Form OSPF Neighbors", titleZh: "建立 OSPF 鄰居", summary: "Bring a broken single-area OSPF topology to full adjacency.", summaryZh: "把損壞的單區域 OSPF 拓撲修復至完整鄰接。", duration: 55, difficulty: "Intermediate", devices: ["3 Routers", "3 PCs"], xp: 100, guideSlug: "ospfv2-single-area", objectives: ["Set stable router IDs", "Fix area and timer mismatches", "Verify FULL neighbors and O routes"], objectivesZh: ["設定穩定 router ID", "修正區域及計時器不匹配", "驗證 FULL 鄰居及 O 路由"], steps: ["Assign router IDs.", "Advertise networks in area 0.", "Repair the intentional mismatch.", "Verify neighbors, routes, and ping."], stepsZh: ["設定 router ID。", "在 area 0 公告網絡。", "修復刻意加入的不匹配。", "驗證鄰居、路由及 ping。"], commands: ["show ip ospf neighbor", "show ip route ospf", "show ip protocols"], rules: [{ label: "A neighbor is FULL", labelZh: "鄰居為 FULL", pattern: "FULL\\/" }, { label: "An OSPF route is installed", labelZh: "已安裝 OSPF 路由", pattern: "(^|\\n)O\\s+\\d" }, { label: "Area 0 is used", labelZh: "使用 Area 0", pattern: "Area\\s+0|area 0" }] },
  { slug: "deliver-dhcp-and-nat", domain: "services", topicCode: "4.1, 4.3, 4.6", title: "Deliver DHCP & NAT", titleZh: "提供 DHCP 與 NAT", summary: "Allocate addresses, relay a remote subnet, and translate traffic at the edge.", summaryZh: "分配地址、中繼遠端子網，並在邊緣轉換流量。", duration: 60, difficulty: "Intermediate", devices: ["2 Routers", "2 Switches", "4 PCs"], xp: 110, guideSlug: "dhcp-dns-ntp", objectives: ["Create a DHCP pool", "Configure DHCP relay", "Verify PAT translations"], objectivesZh: ["建立 DHCP pool", "設定 DHCP relay", "驗證 PAT 轉換"], steps: ["Configure exclusions and a pool.", "Relay branch requests.", "Mark NAT inside and outside.", "Inspect leases and translations."], stepsZh: ["設定排除地址及 pool。", "中繼分公司請求。", "標記 NAT inside 及 outside。", "檢查租約及轉換。"], commands: ["show ip dhcp binding", "show ip nat translations", "show ip nat statistics"], rules: [{ label: "A DHCP binding exists", labelZh: "存在 DHCP binding", pattern: "\\d+\\.\\d+\\.\\d+\\.\\d+\\s+[0-9a-fA-F\\.:-]+" }, { label: "NAT columns are present", labelZh: "存在 NAT 欄位", pattern: "Inside global|Inside local" }, { label: "Translation activity exists", labelZh: "存在轉換活動", pattern: "Total active translations|icmp|tcp|udp" }] },
  { slug: "operate-with-ssh-ntp-syslog", domain: "services", topicCode: "4.2, 4.5, 4.8", title: "Operate with SSH, NTP & Syslog", titleZh: "使用 SSH、NTP 與 Syslog 營運", summary: "Secure management access and create a trustworthy operations timeline.", summaryZh: "保護管理存取並建立可信的營運時間線。", duration: 50, difficulty: "Intermediate", devices: ["2 Routers", "1 Switch", "1 Server"], xp: 90, guideSlug: "ssh-file-transfer", objectives: ["Enable SSH-only access", "Synchronize clocks", "Centralize timestamped logs"], objectivesZh: ["啟用只限 SSH 的存取", "同步時鐘", "集中帶時間戳的日誌"], steps: ["Configure hostname, domain, keys, and a local admin.", "Restrict VTY to SSH.", "Configure NTP and syslog.", "Create and verify an interface event."], stepsZh: ["設定 hostname、domain、金鑰及本地管理員。", "限制 VTY 使用 SSH。", "設定 NTP 及 syslog。", "建立並驗證介面事件。"], commands: ["show ip ssh", "show clock detail", "show logging"], rules: [{ label: "SSH version 2 is enabled", labelZh: "已啟用 SSH version 2", pattern: "SSH Enabled - version 2|SSH version 2" }, { label: "Clock is synchronized", labelZh: "時鐘已同步", pattern: "Time source is NTP|Clock is synchronized" }, { label: "A logging host is configured", labelZh: "已設定 logging host", pattern: "Logging to\\s+\\d|Trap logging" }] },
  { slug: "filter-traffic-with-acls", domain: "security", topicCode: "5.6", title: "Filter Traffic with ACLs", titleZh: "使用 ACL 過濾流量", summary: "Translate policy into ordered ACL entries without blocking required services.", summaryZh: "把政策轉化為有序 ACL，同時不阻擋所需服務。", duration: 55, difficulty: "Intermediate", devices: ["3 Routers", "3 PCs", "1 Server"], xp: 100, guideSlug: "acl-vpn", objectives: ["Write wildcard masks", "Place ACLs", "Use counters to prove behavior"], objectivesZh: ["編寫 wildcard mask", "放置 ACL", "使用計數器證明行為"], steps: ["Write the policy in plain language.", "Build the ACL from specific to general.", "Apply it in the correct direction.", "Generate traffic and inspect counters."], stepsZh: ["先以文字寫出政策。", "由精確到概括建立 ACL。", "以正確方向套用。", "產生流量並檢查計數器。"], commands: ["show access-lists", "show ip interface"], rules: [{ label: "A permit entry exists", labelZh: "存在 permit 項目", pattern: "permit\\s+(ip|tcp|udp|icmp)" }, { label: "A deny entry exists", labelZh: "存在 deny 項目", pattern: "deny\\s+(ip|tcp|udp|icmp)" }, { label: "Match counters are visible", labelZh: "可見匹配計數", pattern: "\\(\\d+ match|matches" }] },
  { slug: "secure-the-access-layer", domain: "security", topicCode: "5.7", title: "Secure the Access Layer", titleZh: "保護接入層", summary: "Combine port security, DHCP snooping, DAI, PortFast, and BPDU Guard.", summaryZh: "結合 port security、DHCP snooping、DAI、PortFast 及 BPDU Guard。", duration: 60, difficulty: "Advanced", devices: ["2 Switches", "1 Router", "3 PCs"], xp: 120, guideSlug: "l2-wireless-security", objectives: ["Define trusted ports", "Build snooping bindings", "Protect user-facing ports"], objectivesZh: ["定義可信埠", "建立 snooping bindings", "保護使用者方向埠"], steps: ["Document trust boundaries.", "Enable DHCP snooping.", "Enable DAI and validate bindings.", "Add sticky port security and STP guards."], stepsZh: ["記錄信任邊界。", "啟用 DHCP snooping。", "啟用 DAI 並驗證 binding。", "加入 sticky port security 及 STP 保護。"], commands: ["show ip dhcp snooping", "show ip dhcp snooping binding", "show port-security interface"], rules: [{ label: "DHCP snooping is enabled", labelZh: "已啟用 DHCP snooping", pattern: "DHCP snooping is enabled|Switch DHCP snooping is enabled" }, { label: "A trusted port exists", labelZh: "存在可信埠", pattern: "Trusted\\s+Yes|trust" }, { label: "Port security is enabled", labelZh: "已啟用 port security", pattern: "Port Security\\s+: Enabled|Secure-up" }] },
  { slug: "read-a-network-api", domain: "automation", topicCode: "6.3, 6.5, 6.7", title: "Read a Network API", titleZh: "讀取網絡 API", summary: "Interpret a REST request and extract operational state from JSON.", summaryZh: "解讀 REST 請求，並從 JSON 提取運作狀態。", duration: 35, difficulty: "Beginner", devices: ["Browser", "API client"], xp: 70, guideSlug: "sdn-architecture-apis", objectives: ["Match CRUD to HTTP verbs", "Read status codes", "Navigate JSON"], objectivesZh: ["把 CRUD 配對 HTTP 動詞", "理解狀態碼", "瀏覽 JSON"], steps: ["Inspect the provided GET request.", "Identify resource, headers, and success code.", "Find interface state and address in JSON.", "Draft a PATCH for the description only."], stepsZh: ["檢查提供的 GET 請求。", "識別資源、headers 及成功狀態碼。", "在 JSON 找出介面狀態及地址。", "草擬只更改 description 的 PATCH。"], commands: ["GET /api/v1/interfaces", "HTTP/1.1 200 OK", "\"operStatus\": \"up\""], rules: [{ label: "A success status is present", labelZh: "存在成功狀態", pattern: "200\\s+OK|\"status\"\\s*:\\s*200" }, { label: "Interface state is found", labelZh: "找到介面狀態", pattern: "\"(operStatus|status)\"\\s*:\\s*\"up\"" }, { label: "An address field is found", labelZh: "找到地址欄位", pattern: "\"(ipv4|address|ipAddress)\"\\s*:" }] },
  { slug: "ccna-branch-capstone", domain: "connectivity", topicCode: "1.0–6.0", title: "CCNA Branch Capstone", titleZh: "CCNA 分公司綜合實驗", summary: "Design, configure, secure, operate, and troubleshoot a small routed campus.", summaryZh: "設計、設定、保護、營運及排解一個小型路由園區網絡。", duration: 120, difficulty: "Advanced", devices: ["3 Routers", "3 Switches", "6 PCs", "2 Servers"], xp: 250, guideSlug: "routing-table-forwarding", objectives: ["Build an addressing plan", "Deploy VLANs, OSPF, services, and ACLs", "Prove requirements with evidence"], objectivesZh: ["建立定址計劃", "部署 VLAN、OSPF、服務及 ACL", "以證據證明需求"], steps: ["Turn the scenario into a design.", "Configure Layer 2 and routed connectivity.", "Deploy services, management, and policy.", "Break two items and troubleshoot from evidence."], stepsZh: ["把情境轉化為設計。", "設定第二層及路由連通性。", "部署服務、管理及政策。", "破壞兩個項目並根據證據排解。"], commands: ["show interfaces trunk", "show spanning-tree", "show ip ospf neighbor", "show ip route", "show access-lists"], rules: [{ label: "VLAN trunks are present", labelZh: "存在 VLAN trunk", pattern: "trunking|Vlans allowed" }, { label: "OSPF reaches FULL", labelZh: "OSPF 達到 FULL", pattern: "FULL\\/" }, { label: "Routes exist", labelZh: "存在路由", pattern: "Gateway of last resort|O\\s+\\d" }, { label: "A policy is present", labelZh: "存在政策", pattern: "permit|deny" }] },
];

const labDetails: Record<
  string,
  Pick<Lab, "scenario" | "challenge" | "requirements" | "reflectionQuestions">
> = {
  "subnet-a-branch-office": {
    scenario: "A branch has four LANs. Each LAN must support no more than 30 addressed interfaces, and the assigned block is 10.10.10.0/24.",
    challenge: "Create four non-overlapping /27 subnets, assign valid host addresses, configure routing, and prove that hosts on different LANs can communicate.",
    requirements: [
      "Record the network address, usable host range, and broadcast address for each /27.",
      "Do not assign a network or broadcast address to an interface.",
      "Use the first usable address as the default gateway in each LAN.",
    ],
    reflectionQuestions: [
      "Why does a /27 provide 30 usable IPv4 host addresses rather than 32?",
      "Which evidence proves that a remote host is reachable through a router rather than only on the local LAN?",
    ],
  },
  "diagnose-an-ethernet-link": {
    scenario: "Two switches are connected, but users report intermittent loss and poor throughput after one side of the link was changed.",
    challenge: "Use interface state, negotiated settings, and error counters to identify the fault, correct both ends, and verify that errors stop increasing.",
    requirements: [
      "Inspect both ends of the same physical link.",
      "Record speed, duplex, CRC errors, input errors, and late collisions before changing the configuration.",
      "Generate traffic after the fix and compare the counters again.",
    ],
    reflectionQuestions: [
      "Why can a duplex mismatch leave a link up while application performance remains poor?",
      "Which counter change would show that the fault is still present?",
    ],
  },
  "build-a-vlan-campus": {
    scenario: "A small office needs separate user and voice broadcast domains across two access switches, with Layer 3 communication provided by a router.",
    challenge: "Create VLANs 10 and 20, carry them across an 802.1Q trunk, configure router subinterfaces, and verify same-VLAN and inter-VLAN traffic.",
    requirements: [
      "Use access ports for endpoints and an explicitly configured trunk between infrastructure devices.",
      "Use the same native VLAN on both ends of the trunk.",
      "Assign a unique IP subnet and default gateway to each VLAN.",
    ],
    reflectionQuestions: [
      "Why can hosts in the same VLAN communicate without a router?",
      "What symptom would a native VLAN mismatch create?",
    ],
  },
  "harden-spanning-tree": {
    scenario: "Three switches form a redundant triangle. The network must retain a backup path without allowing a Layer 2 forwarding loop.",
    challenge: "Select the intended root bridge, verify port roles, and protect endpoint-facing ports with PortFast and BPDU Guard.",
    requirements: [
      "Make SW1 the primary root and SW2 the secondary root for the tested VLAN.",
      "Apply PortFast only to ports that connect to end devices.",
      "Verify that one redundant path is non-forwarding while all switches can reach the root.",
    ],
    reflectionQuestions: [
      "Why must a redundant Layer 2 topology block at least one path?",
      "Why is PortFast unsafe on an ordinary switch-to-switch link?",
    ],
  },
  "static-routing-rescue": {
    scenario: "Three routers connect two user LANs. No dynamic routing protocol is permitted, and a slower backup link must be used only after the preferred path fails.",
    challenge: "Install the minimum IPv4 and IPv6 static routes, add a floating backup route, and prove deterministic failover.",
    requirements: [
      "Use a more specific route when a destination prefix is known.",
      "Give the floating route a higher administrative distance than the preferred route.",
      "Verify the route table before and after disabling the preferred link.",
    ],
    reflectionQuestions: [
      "Why does a floating static route remain absent from the routing table while the preferred route is available?",
      "What additional lookup is required by a next-hop-only static route?",
    ],
  },
  "form-ospf-neighbors": {
    scenario: "Three routers should form one OSPF area, but an intentional parameter mismatch prevents one adjacency from reaching FULL.",
    challenge: "Establish stable single-area OSPFv2 adjacencies, advertise the required LANs, and verify learned routes and end-to-end reachability.",
    requirements: [
      "Assign an explicit, unique router ID to each router.",
      "Place all participating interfaces in area 0.",
      "Compare area, hello/dead timers, authentication, and subnet parameters on the failed adjacency.",
    ],
    reflectionQuestions: [
      "Why does a router ID need to be unique inside the OSPF routing domain?",
      "Which neighbor state or log message best narrows the remaining fault?",
    ],
  },
  "deliver-dhcp-and-nat": {
    scenario: "Branch clients need addresses from a central DHCP server and shared IPv4 Internet access through one edge address.",
    challenge: "Configure DHCP allocation and relay, mark NAT inside/outside interfaces, configure PAT, and prove both leasing and translation.",
    requirements: [
      "Exclude infrastructure addresses from the DHCP pool.",
      "Configure the relay on the client-facing Layer 3 interface when the server is remote.",
      "Match only the intended inside subnet in the NAT rule.",
    ],
    reflectionQuestions: [
      "Why can a DHCP client broadcast not cross a router without relay?",
      "Which fields let PAT distinguish simultaneous flows that share one global address?",
    ],
  },
  "operate-with-ssh-ntp-syslog": {
    scenario: "An operations team needs encrypted remote access, consistent device time, and centralized event records.",
    challenge: "Enable SSH-only management, synchronize time with NTP, send timestamped syslog messages to a server, and verify each service.",
    requirements: [
      "Use a local privileged account and SSH version 2 on the assumed IOS/IOS XE lab image.",
      "Disable inbound Telnet on the VTY lines.",
      "Generate a harmless interface event and confirm that the syslog server receives it with a credible timestamp.",
    ],
    reflectionQuestions: [
      "Why do synchronized clocks matter when comparing events from several devices?",
      "Why is Telnet unsuitable for production management traffic?",
    ],
  },
  "filter-traffic-with-acls": {
    scenario: "User VLAN 10 may reach one TCP service on a server VLAN but must not reach other server addresses. Management traffic must remain available.",
    challenge: "Translate the policy into an ordered extended IPv4 ACL, apply it in the correct direction, and prove permitted and denied outcomes with counters.",
    requirements: [
      "Place specific permit statements before broader deny statements.",
      "Account for the implicit deny at the end of every ACL.",
      "Test both traffic that should pass and traffic that should fail.",
    ],
    reflectionQuestions: [
      "Why can a technically correct ACL still fail when applied to the wrong interface direction?",
      "Which counter evidence proves that the intended entry matched?",
    ],
  },
  "secure-the-access-layer": {
    scenario: "An access switch serves user devices and one trusted DHCP uplink. Rogue DHCP replies and forged ARP messages must be blocked.",
    challenge: "Define the trust boundary, enable DHCP snooping and Dynamic ARP Inspection, and add appropriate endpoint port security.",
    requirements: [
      "Trust only the infrastructure-facing port that legitimately receives DHCP server replies.",
      "Enable DHCP snooping for the tested VLAN before relying on its binding table.",
      "Apply edge protections only after identifying endpoint-facing ports.",
    ],
    reflectionQuestions: [
      "Why is an uplink trust decision different from trusting every access port?",
      "What data does Dynamic ARP Inspection use to validate an untrusted ARP message?",
    ],
  },
  "read-a-network-api": {
    scenario: "A controller exposes interface state through a REST API. You must read an interface safely and prepare a limited description update.",
    challenge: "Identify the resource and HTTP method, interpret the response status and JSON body, then draft a PATCH that changes only the description.",
    requirements: [
      "Do not place credentials or tokens in the evidence field.",
      "Treat a 2xx response as successful only after validating the returned data.",
      "Preserve fields that the requested partial update does not intend to change.",
    ],
    reflectionQuestions: [
      "Why is PATCH more appropriate than PUT for this narrowly scoped update?",
      "Which JSON value proves the interface is operationally up?",
    ],
  },
  "ccna-branch-capstone": {
    scenario: "A new branch requires segmented users, redundant switching, routed connectivity, address services, secure management, and controlled server access.",
    challenge: "Design, implement, secure, and troubleshoot the branch as one documented system, then prove every requirement with command evidence.",
    requirements: [
      "Document the addressing, VLAN, routing, management, and security plan before configuration.",
      "Use OSPF only on the intended routed links and advertise only required networks.",
      "Collect evidence for Layer 2 state, routing, services, security policy, and end-to-end traffic.",
    ],
    reflectionQuestions: [
      "Which failure would you isolate first if local VLAN traffic works but remote traffic fails?",
      "What evidence demonstrates that the final network meets the design rather than merely passing one ping?",
    ],
  },
};

export const labs: Lab[] = labSeeds.map((item, index) => ({
  ...item,
  ...labDetails[item.slug],
  number: `LAB ${String(index + 1).padStart(2, "0")}`,
}));

export const exams = [
  { slug: "foundation-check", title: "Foundation Check", titleZh: "基礎檢查", questions: 24, minutes: 35, level: "Starter", levelZh: "入門", description: "A lower-pressure diagnostic across all six domains.", descriptionZh: "涵蓋六大範疇、壓力較低的診斷測驗。" },
  { slug: "blueprint-sprint", title: "Blueprint Sprint", titleZh: "考綱衝刺", questions: 48, minutes: 70, level: "Exam prep", levelZh: "備考", description: "A weighted half-length exam with detailed review.", descriptionZh: "按考綱比重設計的半長度測驗，附詳細檢討。" },
  { slug: "final-readiness", title: "Final Readiness", titleZh: "最終準備度", questions: 72, minutes: 120, level: "Challenge", levelZh: "挑戰", description: "A full timed simulation for your final study week.", descriptionZh: "為最後一週溫習而設的完整限時模擬試。" },
];

export function getDomain(id: string) {
  return domains.find((domain) => domain.id === id);
}

export function getGuide(slug: string) {
  return guides.find((item) => item.slug === slug);
}

export function getProblem(slug: string) {
  return problems.find((item) => item.slug === slug);
}

export function getLab(slug: string) {
  return labs.find((item) => item.slug === slug);
}
