import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "CVSS 10.0 Firewall VPN RCE & FortiAgent: December 25, 2026 ICT Briefing",
  description:
    "Cisco ASA/FTD CVE-2026-131524 hits CVSS 10.0 and CISA KEV; FortiAgent goes GA; UniFi Remote and year-end tenders. Firewall, switch and AP supply guidance.",
  keywords: [
    "firewall supplier Europe",
    "firewall distributor USA",
    "firewall vendor UK",
    "network switch distributor Germany",
    "wireless WiFi AP supplier Kenya",
    "wireless WiFi AP distributor Malaysia",
    "server supplier Indonesia",
    "router distributor Nigeria",
    "IP phone supplier Europe",
    "GPU distributor USA",
    "AI computing chip supplier Europe",
    "IPPBX vendor South Africa",
    "smart meeting panel supplier UK",
    "ICT infrastructure supplier Africa",
    "enterprise networking distributor Europe",
    "Cisco ASA FTD CVE-2026-131524",
    "Fortinet FortiAgent GA",
    "FG-IR-26-295 FortiManager",
    "Ubiquiti UniFi Remote KVM",
    "December 2026 ICT supply briefing",
    "JSA Solution Shenzhen",
  ],
  alternates: {
    canonical:
      "/events-news/cisco-vpn-rce-fortiagent-ict-tenders-december-2026",
  },
  openGraph: {
    title:
      "CVSS 10.0 Firewall VPN RCE, FortiAgent and Year-End ICT Tenders — December 25, 2026 Supply Briefing",
    description:
      "Cisco's CVSS 10.0 firewall VPN RCE enters CISA KEV, FortiAgent goes GA and year-end tenders keep firewall, switch and AP demand moving — procurement guidance for global integrators.",
    type: "article",
    publishedTime: "2026-12-25",
    tags: [
      "Cisco",
      "Fortinet",
      "Ubiquiti",
      "MikroTik",
      "firewall",
      "network switch",
      "wireless WiFi AP",
      "ICT infrastructure",
    ],
  },
};

export default function CiscoVpnRceFortiagentIctTendersDecember2026() {
  return (
    <article className="min-h-screen bg-[#f0f7ff]">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-primary to-deepblue text-white py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="tag-tech !bg-white/15 !text-white !border-white/25">
              Firewall Security
            </span>
            <span className="tag-tech !bg-white/15 !text-white !border-white/25">
              Agentic Network Ops
            </span>
            <span className="tag-tech !bg-white/15 !text-white !border-white/25">
              Out-of-Band KVM
            </span>
            <span className="tag-tech !bg-white/15 !text-white !border-white/25">
              Regional Tenders
            </span>
          </div>
          <h1 className="text-3xl lg:text-5xl font-extrabold tracking-tight leading-tight mb-6">
            CVSS 10.0 Firewall VPN RCE, FortiAgent and Year-End ICT Tenders —
            December 25, 2026 Supply Briefing
          </h1>
          <div className="flex items-center gap-4 text-white/70 text-sm flex-wrap">
            <time dateTime="2026-12-25">December 25, 2026</time>
            <span>&middot;</span>
            <span>13 min read</span>
            <span>&middot;</span>
            <span>By JSA Solution Editorial Team</span>
          </div>
        </div>
      </section>

      {/* Article Body */}
      <section className="py-12 lg:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Intro */}
          <div className="prose-custom mb-12">
            <p className="text-lg leading-relaxed text-gray mb-6">
              For most of December the enterprise infrastructure story has been
              about capacity &mdash; who owns the GPU, how many 800GE ports a
              fabric can carry, how long memory will stay expensive. This week
              the centre of gravity shifted to the perimeter. On{" "}
              <strong>December 16</strong>, Cisco disclosed a{" "}
              <strong>CVSS 10.0</strong> remote code execution flaw in the VPN
              web server of its Secure Firewall ASA and FTD software that the
              company says has been under active exploitation since November,
              and CISA added it to the Known Exploited Vulnerabilities catalog
              the same day. A day later, on <strong>December 17</strong>,
              Fortinet made <strong>FortiAgent</strong> generally available
              &mdash; a licensed agentic AI workspace that spans firewall,
              switch, extender, access point and analyzer &mdash; while its own
              management plane still carries a <strong>CVSS 9.8</strong>{" "}
              unauthenticated RCE in FortiManager and FortiAnalyzer from the
              December 9 patch wave. And on <strong>December 15</strong>,
              Ubiquiti folded license-free screen sharing, remote desktop and a
              PoE hardware KVM into UniFi, putting out-of-band management on the
              bill of materials rather than in a separate licence column.
            </p>
            <p className="text-lg leading-relaxed text-gray mb-6">
              Underneath those vendor announcements, a year-end public-sector
              buying wave is still moving: a Tier IV data-centre DDoS and WAF
              tender at the Central Bank of Kenya, wireless access point and
              switch bids across Kenya, a leaf-spine core switching award in
              Poland, and a municipal core-and-access refresh in Portugal. This
              briefing covers <strong>December 15 to 25, 2026</strong>. It is
              written for overseas IT integrators, system integrators,
              low-current contractors, project dealers, product distributors
              and retailers who have to turn these signals into a defensible
              quotation &mdash; firewall and network switch buyers in{" "}
              <strong>Europe, the USA, the UK and Germany</strong>, wireless
              WiFi AP and server suppliers quoting{" "}
              <strong>Malaysia and Indonesia</strong>, and router, IP phone,
              IPPBX and smart meeting panel partners serving{" "}
              <strong>Nigeria, Kenya and South Africa</strong>. Vendor claims
              are labelled as such; figures from single-source reporting are
              labelled as such.
            </p>
          </div>

          {/* Table of Contents */}
          <div className="bg-white rounded-xl border border-border p-6 mb-12">
            <h3 className="font-bold text-dark mb-3">In This Article:</h3>
            <ol className="space-y-2 text-sm text-primary">
              <li>
                <a href="#cisco-rce" className="hover:underline">
                  1. Cisco&apos;s CVSS 10.0 Firewall VPN RCE Enters CISA KEV
                </a>
              </li>
              <li>
                <a href="#fortiagent" className="hover:underline">
                  2. FortiAgent Goes GA While the Fortinet Management Plane Needs
                  a 9.8 Patch
                </a>
              </li>
              <li>
                <a href="#unifi-remote" className="hover:underline">
                  3. Ubiquiti UniFi Remote and MikroTik Long-Term: License-Free
                  Out-of-Band Ops
                </a>
              </li>
              <li>
                <a href="#tenders" className="hover:underline">
                  4. Year-End Tenders and the Compliance Clock
                </a>
              </li>
              <li>
                <a href="#playbook" className="hover:underline">
                  5. What Integrators and Distributors Should Do This Quarter
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:underline">
                  6. Frequently Asked Questions
                </a>
              </li>
            </ol>
          </div>

          {/* Section 1: Cisco */}
          <div className="mb-14" id="cisco-rce">
            <h2 className="text-2xl lg:text-3xl font-bold text-dark mb-6 flex items-center gap-3">
              <span className="w-10 h-10 rounded-lg bg-rose-500/10 flex items-center justify-center text-rose-600 font-bold text-lg">
                1
              </span>
              Cisco&apos;s CVSS 10.0 Firewall VPN RCE Enters CISA KEV
            </h2>
            <p className="text-gray leading-relaxed mb-4">
              On <strong>December 16, 2026</strong>, Cisco published{" "}
              <strong>cisco-sa-asaftd-vpn-rce-r4rHZ4QV / CVE-2026-131524</strong>
              , a heap-based buffer overflow (CWE-122, bug CSCwu17860) in the
              VPN web server of Cisco Secure Firewall Adaptive Security
              Appliance (ASA) Software and Secure Firewall Threat Defense (FTD)
              Software. An unauthenticated remote attacker can send crafted
              HTTP requests to an affected device and either crash it or execute
              arbitrary code <strong>as root</strong>, which Cisco says could
              result in complete compromise of the appliance. The base score is{" "}
              <strong>10.0</strong> (CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H).
              The vulnerable configurations are those that enable SSL listen
              sockets &mdash; specifically <code>webvpn enable</code> for SSL
              VPN or <code>crypto ikev2 enable ... client-services port</code>{" "}
              for IKEv2 remote access VPN. Cisco Secure Firewall Management
              Center (FMC) software is confirmed not affected.
            </p>
            <p className="text-gray leading-relaxed mb-4">
              Two details make this an urgent procurement and service item
              rather than a routine patch cycle. First, Cisco&apos;s Product
              Security Incident Response Team (PSIRT) says it became aware of{" "}
              <strong>active exploitation in November 2026</strong>, and CISA
              added CVE-2026-131524 to its{" "}
              <strong>Known Exploited Vulnerabilities catalog on December 16,
              2026</strong>. Second, the fix was quietly included in Cisco&apos;s{" "}
              <strong>September 2026 hardening release</strong>, but &mdash;
              Cisco explicitly warns &mdash; that release does{" "}
              <strong>not</strong> contain the fixes for the separate SSL VPN
              vulnerabilities disclosed on December 16. In practice, an
              appliance already on a recent hardened build may still be exposed
              to the auth-bypass cluster, and an appliance on an older build
              needs both.
            </p>
            <p className="text-gray leading-relaxed mb-4">
              That second batch,{" "}
              <strong>cisco-sa-asaftd-authbypass-h79qD82x</strong> (first
              published December 16, updated December 17), groups four
              independent SSL VPN flaws with no workarounds. Cisco says this
              batch is not known to be publicly exploited, and that devices are{" "}
              <strong>not affected</strong> if every tunnel group &mdash;
              including <code>DefaultRAGroup</code> and{" "}
              <code>DefaultWEBVPNGroup</code> &mdash; authenticates with digital
              certificates (SCEP enrollment disabled) or SAML 2.0 SSO.
              Cloud-delivered Firewall, cdFMC and Secure FMC are out of scope.
            </p>
            <div className="overflow-x-auto mb-6 mt-6">
              <table className="w-full text-sm border-collapse bg-white rounded-xl overflow-hidden">
                <thead>
                  <tr className="bg-primary text-white">
                    <th className="text-left p-3 font-semibold">
                      Advisory / CVE
                    </th>
                    <th className="text-left p-3 font-semibold">Issue</th>
                    <th className="text-left p-3 font-semibold">SIR / CVSS</th>
                  </tr>
                </thead>
                <tbody className="text-gray">
                  <tr className="border-b border-border">
                    <td className="p-3 font-medium text-dark">
                      CVE-2026-131524 (vpn-rce-r4rHZ4QV)
                    </td>
                    <td className="p-3">
                      VPN web server heap overflow, unauthenticated root RCE
                    </td>
                    <td className="p-3">Critical / 10.0</td>
                  </tr>
                  <tr className="border-b border-border bg-slate-50">
                    <td className="p-3 font-medium text-dark">
                      CVE-2026-131525 (authbypass batch)
                    </td>
                    <td className="p-3">
                      SSL VPN authentication bypass via stale auth handle
                    </td>
                    <td className="p-3">High / 7.4</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="p-3 font-medium text-dark">
                      CVE-2026-131527
                    </td>
                    <td className="p-3">
                      Remote SSL VPN login hijack of another user, no password
                    </td>
                    <td className="p-3">Medium / 6.8</td>
                  </tr>
                  <tr className="border-b border-border bg-slate-50">
                    <td className="p-3 font-medium text-dark">
                      CVE-2026-131526
                    </td>
                    <td className="p-3">
                      Cancellation of another user&apos;s MFA/password login
                      (DoS)
                    </td>
                    <td className="p-3">Medium / 5.3</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="p-3 font-medium text-dark">
                      CVE-2026-131529
                    </td>
                    <td className="p-3">
                      Invalid VPN username match hijacks a pending session
                    </td>
                    <td className="p-3">Medium / 5.3</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-dark">
                      CVE-2026-131530 (esa-code-inj-8zUTerfW)
                    </td>
                    <td className="p-3">
                      Secure Email Gateway Anti-Spam code injection, root
                    </td>
                    <td className="p-3">Critical SIR / 6.5</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-gray leading-relaxed mb-4">
              Fixed releases are where quotation discipline matters. For{" "}
              <strong>ASA Software</strong>: 9.20 &rarr; 9.20.4.54, 9.22 &rarr;
              9.22.3.50, 9.24 &rarr; 9.24.10.3, while 9.18 and earlier and 9.23
              require migration to a fixed release. For{" "}
              <strong>FTD Software</strong>: 7.4 gets hotfix 7.4.12-HZ-3 with
              7.4.13 due January 2027; 7.6 gets hotfix 7.6.10-ES-1 with 7.6.11
              due January 2027; 7.2 and earlier, 7.7 and 10.0 require migration,
              and 10.1 has hotfixes 10.1.1-F-2 (Secure Firewall 200 Series) and
              10.1.1-E-1 (other platforms). Separately,{" "}
              <strong>CVE-2026-131530</strong> affects Cisco Secure Email
              Gateway physical and virtual appliances running an Anti-Spam
              engine earlier than <strong>3.13.3-118</strong>, gives root
              command execution through a chain of weaknesses, and Cisco says
              PSIRT became aware of <strong>active exploitation in December
              2026</strong>. The fix is distributed via Anti-Spam engine
              3.13.3-118 or later; Cisco Secure Email Cloud Gateway needs no
              customer action.
            </p>
            <div className="bg-white rounded-xl border border-border p-6 mb-4">
              <h3 className="font-bold text-dark mb-2">
                What it means for firewall supply
              </h3>
              <p className="text-gray text-sm leading-relaxed">
                <strong>Re-check the exact build.</strong> A firewall
                distributor or integrator quoting Europe, the USA, the UK or
                Germany should not describe a device as &ldquo;patched&rdquo; on
                the basis of a September hardening image alone.{" "}
                <strong>Confirm the branch and hotfix.</strong> Verify the exact
                ASA or FTD release, the hotfix status for 7.4/7.6, and whether
                remote-access VPN is enabled at all.{" "}
                <strong>Hunt after upgrading.</strong> For any internet-facing
                appliance, recommend a post-upgrade review of VPN connections,
                administrator accounts, firewall rules and login logs. Because
                no workaround exists, remediation is a software upgrade or a
                hardware migration &mdash; and migration is exactly where lead
                times and stock availability become a commercial variable for
                ICT infrastructure suppliers.
              </p>
            </div>
            <figure className="mt-10">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
                <img
                  src="/images/news/cisco-vpn-rce-fortiagent-ict-tenders-december-2026-hero.png"
                  alt="Enterprise firewall and network switch appliances with fiber cabling and a glowing security shield in a network operations centre, illustrating the December 2026 ICT supply briefing on firewall VPN security, agentic network operations and year-end tenders"
                  width={1536}
                  height={1024}
                  loading="lazy"
                  className="h-auto w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 text-sm leading-relaxed text-slate-500">
                <strong className="font-semibold text-slate-700">
                  Figure 1 &mdash; The perimeter is the procurement story:
                </strong>{" "}
                a CVSS 10.0 firewall VPN exploit, a licensed agentic operations
                workspace and license-free out-of-band management all converge
                on the same question &mdash; which exact build, SKU and
                licence is on the quotation.
              </figcaption>
            </figure>
          </div>

          {/* Section 2: Fortinet */}
          <div className="mb-14" id="fortiagent">
            <h2 className="text-2xl lg:text-3xl font-bold text-dark mb-6 flex items-center gap-3">
              <span className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-600 font-bold text-lg">
                2
              </span>
              FortiAgent Goes GA While the Fortinet Management Plane Needs a 9.8
              Patch
            </h2>
            <p className="text-gray leading-relaxed mb-4">
              On <strong>December 17, 2026</strong>, Fortinet announced the
              general availability of <strong>FortiAgent</strong>, an agentic AI
              workspace that brings network and security operations together
              across the Fortinet AI-Native Security Fabric. According to
              Fortinet, teams can use natural-language requests to investigate
              incidents, trace root causes, review configurations against best
              practices and propose changes; the workspace executes approved
              actions through secure API and{" "}
              <strong>Model Context Protocol (MCP)</strong> connections and
              keeps a record of activity. Fortinet says sensitive data is masked
              before it is sent to FortiAI Inference, its hosted inference
              service, and that product credentials stay on the
              administrator&apos;s device.
            </p>
            <p className="text-gray leading-relaxed mb-4">
              FortiAgent is available at launch for{" "}
              <strong>
                FortiGate, FortiSwitch, FortiExtender, FortiAP and FortiAnalyzer
              </strong>{" "}
              across supported hardware and VM deployments, with{" "}
              <strong>FortiOS 7.4 or later</strong> required. It is delivered
              through the <strong>FortiGuard Agentic AI Operations Service</strong>{" "}
              in two commercial forms: a bundled licence with Fortinet-hosted
              inference, or a standalone subscription that lets an organisation
              connect its own LLMs, agents and tools to supported Fortinet
              products. Fortinet says no infrastructure migration or
              replacement of existing management consoles is needed. Notably,
              the launch coverage does not publish measured investigation-time
              savings, so buyers should treat the productivity case as
              vendor-stated until piloted.
            </p>
            <p className="text-gray leading-relaxed mb-4">
              The timing is awkward in a useful way. The same December 9 PSIRT
              wave that Fortinet published earlier this month included{" "}
              <strong>FG-IR-26-295 / CVE-2026-149137</strong>, a{" "}
              <strong>CVSS 9.8</strong> path-traversal flaw (CWE-22) in{" "}
              <code>clusterd</code> affecting{" "}
              <strong>
                FortiManager, FortiAnalyzer, FortiManager Cloud and FortiAnalyzer
                Cloud
              </strong>{" "}
              that allows an unauthenticated attacker to execute arbitrary code
              or commands via crafted packets. There is no virtual patch. Fixed
              builds are FortiManager and FortiAnalyzer 8.0.2, 7.6.8, 7.4.12 and
              7.2.13 (and the matching Cloud builds). Fortinet also listed{" "}
              <strong>FG-IR-26-296 / CVE-2026-149138</strong> (CVSS 9.1, weak
              password recovery in FortiAuthenticator 8.0.0&ndash;8.0.4 &rarr;
              8.0.5 and 6.6.0&ndash;6.6.11 &rarr; 6.6.12; disabling portal
              password reset is a workaround) and{" "}
              <strong>FG-IR-26-292 / CVE-2026-149134</strong> (CVSS 7.5 race
              condition in FortiAnalyzer/FortiManager httpd, with{" "}
              <code>set apache-mode prefork</code> as a workaround added December
              15). Fortinet reports none of these three as known exploited, and
              credits internally discovered findings to a researcher using the
              frontier AI model Claude Mythos &mdash; the same pattern seen
              across the December patch wave.
            </p>
            <div className="overflow-x-auto mb-6 mt-6">
              <table className="w-full text-sm border-collapse bg-white rounded-xl overflow-hidden">
                <thead>
                  <tr className="bg-primary text-white">
                    <th className="text-left p-3 font-semibold">
                      Fortinet item
                    </th>
                    <th className="text-left p-3 font-semibold">Surface</th>
                    <th className="text-left p-3 font-semibold">
                      Severity / CVSS
                    </th>
                    <th className="text-left p-3 font-semibold">
                      Fixed or mitigation
                    </th>
                  </tr>
                </thead>
                <tbody className="text-gray">
                  <tr className="border-b border-border">
                    <td className="p-3 font-medium text-dark">
                      FG-IR-26-295 / CVE-2026-149137
                    </td>
                    <td className="p-3">
                      FortiManager / FortiAnalyzer <code>clusterd</code>
                    </td>
                    <td className="p-3">Critical / 9.8</td>
                    <td className="p-3">
                      8.0.2 / 7.6.8 / 7.4.12 / 7.2.13; no virtual patch
                    </td>
                  </tr>
                  <tr className="border-b border-border bg-slate-50">
                    <td className="p-3 font-medium text-dark">
                      FG-IR-26-296 / CVE-2026-149138
                    </td>
                    <td className="p-3">
                      FortiAuthenticator password recovery
                    </td>
                    <td className="p-3">Critical / 9.1</td>
                    <td className="p-3">
                      8.0.5 / 6.6.12, or disable portal password reset
                    </td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="p-3 font-medium text-dark">
                      FG-IR-26-292 / CVE-2026-149134
                    </td>
                    <td className="p-3">
                      FortiAnalyzer / FortiManager httpd race
                    </td>
                    <td className="p-3">High / 7.5</td>
                    <td className="p-3">
                      8.0.3 / 7.6.10, or <code>apache-mode prefork</code>
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-dark">
                      FortiAgent GA (Dec 17)
                    </td>
                    <td className="p-3">
                      FortiGate / FortiSwitch / FortiExtender / FortiAP /
                      FortiAnalyzer
                    </td>
                    <td className="p-3">Product launch</td>
                    <td className="p-3">
                      FortiOS 7.4+; FortiGuard Agentic AI Operations Service
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="bg-white rounded-xl border border-border p-6 mb-4">
              <h3 className="font-bold text-dark mb-2">
                What it means for Fortinet channel partners
              </h3>
              <p className="text-gray text-sm leading-relaxed">
                <strong>Patch the manager before the agent.</strong> The
                agentic-ops story and the 9.8 management-plane flaw point at the
                same upgrade gate. A customer cannot sensibly adopt FortiAgent
                across FortiGate, FortiSwitch and FortiAP while the
                FortiManager or FortiAnalyzer that governs them runs an
                unpatched <code>clusterd</code>, and FortiOS 7.4+ becomes the
                practical baseline for any new bill of materials.{" "}
                <strong>Separate the quotation lines.</strong> For firewall and
                wireless WiFi AP distributors in Africa, the Middle East and
                Southeast Asia, the disclosure creates two distinct lines: the
                patch-or-upgrade service for existing estates, and the licensed
                FortiAgent subscription for new deployments. Scope them
                separately so a &ldquo;free&rdquo; AI operations demo does not
                mask a required management-plane upgrade.
              </p>
            </div>
          </div>

          {/* Section 3: Ubiquiti / MikroTik */}
          <div className="mb-14" id="unifi-remote">
            <h2 className="text-2xl lg:text-3xl font-bold text-dark mb-6 flex items-center gap-3">
              <span className="w-10 h-10 rounded-lg bg-teal-500/10 flex items-center justify-center text-teal-600 font-bold text-lg">
                3
              </span>
              Ubiquiti UniFi Remote and MikroTik Long-Term: License-Free
              Out-of-Band Ops
            </h2>
            <p className="text-gray leading-relaxed mb-4">
              On <strong>December 15, 2026</strong>, Ubiquiti launched{" "}
              <strong>UniFi Remote</strong>, folding screen sharing, remote
              desktop and a hardware KVM into one license-free platform inside
              UniFi Site Manager. According to Ubiquiti&apos;s announcement and
              subsequent coverage, <strong>UniFi Endpoint</strong> lets users
              share a screen with administrators for remote support without
              extra applications or licensing, while a{" "}
              <strong>Remote Agent</strong> provides access to Mac and Windows
              computers across sites from the same console. The companion{" "}
              <strong>UniFi Remote KVM</strong> is a compact PoE-powered device
              delivering 4K video and <strong>BIOS-level</strong> keyboard and
              mouse control even when a host will not fully boot; optional
              accessories cover remote power control, USB file sharing, serial
              console access and an eight-unit rackmount. Ubiquiti says the
              system uses zero-trust networking and granular access permissions
              with no licensing fees. Chinese tech media reported a{" "}
              <strong>$219</strong> price point and <strong>NDAA compliance</strong>
              , with KVM shipping expected from <strong>January 2027</strong>;
              treat pricing and compliance details as vendor-and-press reported
              and confirm against the official SKU sheet before quoting.
            </p>
            <p className="text-gray leading-relaxed mb-4">
              The significance for the channel is less the KVM itself than what
              it represents: out-of-band management is moving from a specialist
              add-on into the mainstream network bill of materials, with{" "}
              <strong>no recurring licence</strong> attached. For low-current
              contractors and system integrators deploying branch offices,
              retail sites, school campuses or industrial edge cabinets, a PoE
              KVM with serial and ATX control can collapse what used to be three
              separate procurement lines &mdash; remote access software, a
              console server and a physical KVM &mdash; into one UniFi-managed
              item, provided the site already runs UniFi networking. That is a
              natural attach to router, switch and wireless WiFi AP orders, and
              to the IP phone and smart meeting panel endpoints that
              increasingly share the same PoE switch budget.
            </p>
            <p className="text-gray leading-relaxed mb-4">
              On the other side of the value spectrum, <strong>MikroTik</strong>{" "}
              continues to keep RouterOS long-term channel current:{" "}
              <strong>7.24.8 (long-term)</strong>, released{" "}
              <strong>December 7, 2026</strong>, bundles security fixes
              including <strong>CVE-2026-99362, CVE-2026-99744 and
              CVE-2026-139281</strong> alongside BGP, OSPF, OVPN and device-mode
              fixes. For router distributors serving cost-sensitive integrators
              in Europe, Nigeria and Indonesia, the long-term track remains the
              safer default for production links than chasing short-term
              releases, and any quotation should state which track the supplied
              image runs.
            </p>
            <div className="bg-white rounded-xl border border-border p-6 mb-4">
              <h3 className="font-bold text-dark mb-2">
                What it means for edge and branch projects
              </h3>
              <p className="text-gray text-sm leading-relaxed">
                <strong>Budget for out-of-band access explicitly.</strong> It is
                the difference between a truck roll and a BIOS-level recovery
                when a remote firewall, server or IPPBX fails.{" "}
                <strong>Verify compliance on the exact SKU.</strong> Where US
                federal or state funding is involved, confirm NDAA and
                compliance documentation on the specific part number.{" "}
                <strong>Keep the licence model transparent.</strong> Where a
                distributor mixes Ubiquiti, MikroTik and other brands,
                license-free tooling and subscription-managed operations are now
                being sold side by side to the same buyer.
              </p>
            </div>
          </div>

          {/* Section 4: Tenders */}
          <div className="mb-14" id="tenders">
            <h2 className="text-2xl lg:text-3xl font-bold text-dark mb-6 flex items-center gap-3">
              <span className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-600 font-bold text-lg">
                4
              </span>
              Year-End Tenders and the Compliance Clock
            </h2>
            <p className="text-gray leading-relaxed mb-4">
              Year-end public-sector procurement remains a live source of
              firewall, switch and wireless AP demand. Representative notices
              seen in the <strong>December 14&ndash;24 window</strong> &mdash;
              all subject to the official tender documents and any corrigendum
              &mdash; include:
            </p>
            <div className="overflow-x-auto mb-6 mt-6">
              <table className="w-full text-sm border-collapse bg-white rounded-xl overflow-hidden">
                <thead>
                  <tr className="bg-primary text-white">
                    <th className="text-left p-3 font-semibold">
                      Buyer / region
                    </th>
                    <th className="text-left p-3 font-semibold">Scope</th>
                    <th className="text-left p-3 font-semibold">
                      Reference &amp; timing
                    </th>
                  </tr>
                </thead>
                <tbody className="text-gray">
                  <tr className="border-b border-border">
                    <td className="p-3 font-medium text-dark">
                      Central Bank of Kenya
                    </td>
                    <td className="p-3">
                      DDoS mitigation and ADC/WAF for the CBK-IMS Tier IV Data
                      Centre
                    </td>
                    <td className="p-3">
                      CBK/086/2026-2027, published Dec 18, closes Dec 29, 2026
                    </td>
                  </tr>
                  <tr className="border-b border-border bg-slate-50">
                    <td className="p-3 font-medium text-dark">
                      Kenya Law Reform Commission
                    </td>
                    <td className="p-3">
                      Long-range wireless access points (2 units,
                      AGPO-reserved)
                    </td>
                    <td className="p-3">
                      KLRC/800/RFQ/0019/2026-27, published Dec 24, closes Jan 6,
                      2027
                    </td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="p-3 font-medium text-dark">
                      Coast Water Works Development Agency, Kenya
                    </td>
                    <td className="p-3">
                      Supply and installation of Wi-Fi access points (6 units)
                    </td>
                    <td className="p-3">
                      CWWDA/707/RFQ/0020/2026-27, published Dec 18, closes Dec
                      30, 2026
                    </td>
                  </tr>
                  <tr className="border-b border-border bg-slate-50">
                    <td className="p-3 font-medium text-dark">
                      Poland (public sector, via TED)
                    </td>
                    <td className="p-3">
                      Leaf-spine data-centre core switching &mdash; 2 spine, 4
                      leaf, optics, licences, support; approx. PLN 1.31M excl.
                      VAT
                    </td>
                    <td className="p-3">
                      TED 881852-2026, published Dec 19, 2026
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-dark">
                      Município da Maia, Portugal
                    </td>
                    <td className="p-3">
                      Core and access switches, modules, PSU, 38&times; 10G
                      optics and integration; approx. EUR 195,285 excl. VAT
                    </td>
                    <td className="p-3">28543/2026, evaluation stage</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-gray leading-relaxed mb-4">
              Two patterns matter more than any single award. First, the Tier IV
              and leaf-spine packages bundle{" "}
              <strong>switching, optics, licences and manufacturer support</strong>{" "}
              into one lot &mdash; which favours suppliers who can deliver a
              complete, compliant bill of materials and export documentation
              rather than a single box. Second, East African tenders continue to
              pair <strong>wireless WiFi AP</strong> and{" "}
              <strong>network switch</strong> scopes with short RFQ windows and
              local registration or AGPO requirements, so a distributor&apos;s
              ability to pre-stage stock and paperwork determines whether a
              quote is even eligible.
            </p>
            <p className="text-gray leading-relaxed mb-4">
              On the compliance side, the <strong>EU Cyber Resilience Act</strong>{" "}
              is now one year from full application on{" "}
              <strong>11 December 2027</strong>, with vulnerability-reporting
              obligations already in force since September 11, 2026 (24-hour
              early warning for actively exploited flaws, 72-hour follow-up).
              Connected hardware and firmware sold into the EU &mdash; switches,
              routers, firewalls, wireless APs, IP phones &mdash; will need
              secure-by-default design, technical documentation and a
              machine-readable SBOM, risk-based conformity assessment, CE
              marking and security support for at least five years. Separately,
              a <strong>US Section 301</strong> proposed-action notice published
              December 3, 2026 (comment and hearing-request deadline{" "}
              <strong>January 5, 2027</strong>) lists consumer electronics,
              semiconductors and telecom among targeted sectors, with proposed
              tariffs still at the proposal stage and not yet in force. Neither
              item is a reason to pause a project, but both belong in the 2027
              landed-cost and documentation assumptions for Europe and
              USA-bound shipments.
            </p>
            <div className="bg-white rounded-xl border border-border p-6 mb-4">
              <h3 className="font-bold text-dark mb-2">
                What it means for regional buyers
              </h3>
              <p className="text-gray text-sm leading-relaxed">
                For ICT infrastructure suppliers quoting Kenya, Malaysia,
                Indonesia, Nigeria and South Africa, the opportunity is in
                tender-ready completeness &mdash; fixed builds, matching optics,
                valid licences, manufacturer support letters and country-specific
                registration. For Europe, the USA, the UK and Germany, the
                differentiator is compliance evidence: SBOM, support term and
                conformity documentation delivered with the hardware, not after
                a customer asks.
              </p>
            </div>
          </div>

          {/* Section 5: Playbook */}
          <div className="mb-14" id="playbook">
            <h2 className="text-2xl lg:text-3xl font-bold text-dark mb-6 flex items-center gap-3">
              <span className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-600 font-bold text-lg">
                5
              </span>
              What Integrators and Distributors Should Do This Quarter
            </h2>
            <ul className="list-disc pl-6 space-y-3 text-gray leading-relaxed mb-6">
              <li>
                <strong>Audit the perimeter first.</strong> Inventory ASA/FTD
                and Secure Email Gateway appliances, record the exact branch and
                hotfix, and check whether SSL VPN or IKEv2 client services are
                enabled. Treat CVE-2026-131524 as exploited and schedule a
                compromise review, not just an upgrade.
              </li>
              <li>
                <strong>Separate &ldquo;hardened&rdquo; from
                &ldquo;fully fixed.&rdquo;</strong> Cisco&apos;s September 2026
                hardening release does not include the December 16 SSL VPN
                fixes. Verify against the Combined First Fixed result in the
                Cisco Software Checker before stating compliance.
              </li>
              <li>
                <strong>Patch the manager before the agent.</strong> For
                Fortinet estates, clear FG-IR-26-295 (9.8) on FortiManager /
                FortiAnalyzer and FG-IR-26-296 on FortiAuthenticator before
                piloting FortiAgent, and set FortiOS 7.4+ as the baseline for
                new quotes.
              </li>
              <li>
                <strong>Quote licences and services as line items.</strong>{" "}
                FortiAgent&apos;s bundled-versus-standalone service
                subscription, and the absence of licence fees on UniFi Remote,
                changes total cost of ownership on multi-site deals. Make the
                model explicit.
              </li>
              <li>
                <strong>Add out-of-band access to the branch BOM.</strong> A PoE
                KVM with serial and power control is now a mainstream,
                license-free line item alongside switches, routers, wireless
                WiFi APs and IP phones.
              </li>
              <li>
                <strong>Build tender and compliance packs in advance.</strong>{" "}
                Pre-assemble fixed-build confirmations, optics lists, support
                letters, SBOM and CE documentation, and export paperwork for
                Europe, the USA, Germany, the UK, Malaysia, Indonesia, Nigeria,
                Kenya and South Africa.
              </li>
            </ul>
            <div className="bg-gradient-to-r from-primary/5 to-blue-50 rounded-xl border border-primary/15 p-6">
              <h3 className="font-bold text-dark mb-2">Closing</h3>
              <p className="text-gray leading-relaxed text-sm">
                This week&apos;s common thread is that the edge is no longer
                just a forwarding or filtering problem &mdash; it is a
                verification problem. Whether the question is which ASA build
                closes a CVSS 10.0 flaw, which FortiManager patch has to land
                before an AI agent is allowed to make changes, or which licence
                model governs a remote KVM, the answer is a specific build, a
                specific SKU and a specific document. JSA Solution supplies{" "}
                <strong>
                  servers, network switches, wireless WiFi APs, IP phones, GPUs
                  and AI computing chips, firewalls, IPPBX systems, routers and
                  smart meeting panels
                </strong>{" "}
                from{" "}
                <strong>
                  Cisco, Huawei, HP, Ruckus, Fortinet, Yealink, Grandstream,
                  Fanvil, Ubiquiti, NVIDIA and MikroTik
                </strong>{" "}
                &mdash; with consolidated quotations, allocation planning,
                migration mapping and export documentation for overseas
                integrators, contractors and distributors. If you are planning a
                Q1 2027 refresh or a tender submission, send us the bill of
                materials and we will help verify the exact fixed builds and
                compliant equivalents before you commit.
              </p>
            </div>
          </div>

          {/* Section 6: FAQ */}
          <div className="mb-14" id="faq">
            <h2 className="text-2xl lg:text-3xl font-bold text-dark mb-6 flex items-center gap-3">
              <span className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                6
              </span>
              Frequently Asked Questions
            </h2>
            <div className="space-y-5">
              <div className="bg-white rounded-xl border border-border p-5">
                <h3 className="font-bold text-dark mb-2">
                  What is CVE-2026-131524 and why is it rated 10.0?
                </h3>
                <p className="text-gray text-sm leading-relaxed">
                  A heap-based buffer overflow (CWE-122) in the VPN web server
                  of Cisco Secure Firewall ASA and FTD software. An
                  unauthenticated remote attacker can send crafted HTTP requests
                  to crash the device or execute arbitrary code as root,
                  potentially compromising it completely. Cisco assigned CVSS
                  10.0 and says PSIRT became aware of active exploitation in
                  November 2026; CISA added it to the KEV catalog on December 16,
                  2026.
                </p>
              </div>
              <div className="bg-white rounded-xl border border-border p-5">
                <h3 className="font-bold text-dark mb-2">
                  Does Cisco&apos;s September 2026 hardening release fix the
                  December 16 SSL VPN flaws?
                </h3>
                <p className="text-gray text-sm leading-relaxed">
                  No. Cisco states that while the September 2026 hardening
                  releases include the fix for CVE-2026-131524, they do{" "}
                  <strong>not</strong> include the fixes for the SSL VPN
                  vulnerabilities disclosed on December 16 (CVE-2026-131525,
                  -131526, -131527, -131529). Use the Cisco Software Checker&apos;s
                  Combined First Fixed result to confirm full coverage.
                </p>
              </div>
              <div className="bg-white rounded-xl border border-border p-5">
                <h3 className="font-bold text-dark mb-2">
                  Which Cisco ASA and FTD releases are fixed?
                </h3>
                <p className="text-gray text-sm leading-relaxed">
                  ASA: 9.20.4.54, 9.22.3.50 and 9.24.10.3; 9.18 and earlier and
                  9.23 must migrate. FTD: hotfix 7.4.12-HZ-3 (7.4.13 due Jan
                  2027), hotfix 7.6.10-ES-1 (7.6.11 due Jan 2027), and hotfixes
                  10.1.1-F-2 / 10.1.1-E-1 for 10.1; 7.2 and earlier, 7.7 and
                  10.0 must migrate. There are no workarounds.
                </p>
              </div>
              <div className="bg-white rounded-xl border border-border p-5">
                <h3 className="font-bold text-dark mb-2">
                  What is FortiAgent and what does it require?
                </h3>
                <p className="text-gray text-sm leading-relaxed">
                  FortiAgent is Fortinet&apos;s agentic AI workspace for network
                  and security operations, generally available December 17,
                  2026 for FortiGate, FortiSwitch, FortiExtender, FortiAP and
                  FortiAnalyzer on FortiOS 7.4 or later. It uses API and MCP
                  connections to execute human-approved changes and is licensed
                  through the FortiGuard Agentic AI Operations Service, either
                  bundled with hosted inference or as a standalone subscription.
                </p>
              </div>
              <div className="bg-white rounded-xl border border-border p-5">
                <h3 className="font-bold text-dark mb-2">
                  Which Fortinet management products are affected by
                  FG-IR-26-295?
                </h3>
                <p className="text-gray text-sm leading-relaxed">
                  FortiManager, FortiAnalyzer, FortiManager Cloud and
                  FortiAnalyzer Cloud. The CVSS 9.8 path-traversal flaw in{" "}
                  <code>clusterd</code> allows unauthenticated remote code
                  execution; fixed builds are 8.0.2, 7.6.8, 7.4.12 and 7.2.13
                  (and matching Cloud builds). There is no virtual patch and
                  Fortinet does not list it as known exploited.
                </p>
              </div>
              <div className="bg-white rounded-xl border border-border p-5">
                <h3 className="font-bold text-dark mb-2">
                  What did Ubiquiti launch on December 15, 2026?
                </h3>
                <p className="text-gray text-sm leading-relaxed">
                  UniFi Remote &mdash; a license-free platform in Site Manager
                  with screen sharing (UniFi Endpoint), cross-site remote
                  desktop (Remote Agent) and a PoE-powered hardware KVM offering
                  4K video and BIOS-level control. Optional accessories add
                  remote power, USB file sharing, serial console and an
                  eight-unit rackmount. Press reports cite a $219 price and
                  January 2027 KVM shipping; confirm against the official SKU
                  sheet.
                </p>
              </div>
              <div className="bg-white rounded-xl border border-border p-5">
                <h3 className="font-bold text-dark mb-2">
                  Are there live network and security tenders in December 2026?
                </h3>
                <p className="text-gray text-sm leading-relaxed">
                  Yes. Notices included a DDoS/ADC/WAF package for the Central
                  Bank of Kenya&apos;s Tier IV data centre (closes Dec 29),
                  wireless AP and switch RFQs in Kenya (closing Dec 30 and Jan
                  6), a Poland leaf-spine core switching award (TED 881852-2026)
                  and a Portuguese municipal core-and-access switch procurement
                  (28543/2026). Always verify on the official portal.
                </p>
              </div>
              <div className="bg-white rounded-xl border border-border p-5">
                <h3 className="font-bold text-dark mb-2">
                  Which product categories and brands does JSA Solution supply?
                </h3>
                <p className="text-gray text-sm leading-relaxed">
                  Servers, network switches, wireless WiFi APs, IP phones, GPUs
                  and AI computing chips, firewalls, IPPBX, routers and smart
                  meeting panels from Cisco, Huawei, HP, Ruckus, Fortinet,
                  Yealink, Grandstream, Fanvil, Ubiquiti, NVIDIA and MikroTik,
                  with consolidated quotations, allocation planning, migration
                  mapping and export documentation for overseas integrators,
                  contractors and distributors.
                </p>
              </div>
            </div>
          </div>

          
          {/* Quotation CTA */}
          <div className="bg-white rounded-2xl border border-border p-8 text-center mb-14">
            <h3 className="text-xl font-bold text-dark mb-3">Sending a patch-ready bid for a regional tender?</h3>
            <p className="text-gray leading-relaxed mb-6 max-w-2xl mx-auto">Share your Cisco VPN, Fortinet security and switching bill of materials. JSA Solution returns fixed-firmware stock availability, allocation options and documented lead times for overseas integrators.</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link
                href="/contact"
                className="px-6 py-3 rounded-lg bg-primary text-white font-semibold hover:bg-deepblue transition-colors"
              >
                Request a Quotation
              </Link>
              <Link
                href="/products/networking"
                className="px-6 py-3 rounded-lg border border-primary text-primary font-semibold hover:bg-primary hover:text-white transition-colors"
              >
                Browse Security &amp; Networking
              </Link>
            </div>
          </div>


          {/* Product & Model Coverage for Procurement */}
          <div className="mb-14" id="product-coverage">
            <h2 className="text-2xl lg:text-3xl font-bold text-dark mb-6">
              Product &amp; Model Coverage for Procurement
            </h2>
            <p className="text-gray leading-relaxed mb-5">
              When a security advisory lands in the middle of a tender, the winning bid is rarely the cheapest line item &mdash; it is the one with a fixed firmware baseline, documented stock availability and a supplier who can quote the entire edge. The table below maps the categories and exact series JSA Solution can consolidate for security-led procurement across overseas integrator and contractor projects.
            </p>
            <div className="overflow-x-auto rounded-xl border border-border bg-white mb-6">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 text-dark">
                  <tr>
                    <th className="text-left p-4 font-semibold">Procurement Layer</th>
                    <th className="text-left p-4 font-semibold">Representative Series &amp; Models JSA Can Quote</th>
                    <th className="text-left p-4 font-semibold">Buying Intent &amp; Regional Search Terms</th>
                  </tr>
                </thead>
                <tbody className="text-gray">
                  <tr className="border-t border-border">
                    <td className="p-4 font-medium text-dark">Firewalls, VPN &amp; Zero Trust</td>
                    <td className="p-4">Fortinet FortiGate 600F Series, FortiAgent, Cisco Firepower 2100 Series, Huawei USG Series, Juniper SRX Series, Hillstone A-Series NGFW, Sangfor NGAF, next-generation firewall, UTM appliance, VPN gateway, SSL inspection, IPS, zero trust, SASE, network segmentation</td>
                    <td className="p-4">firewall supplier Europe, Fortinet distributor USA, NGFW vendor UK, zero trust appliance supplier Germany</td>
                  </tr>
                  <tr className="border-t border-border">
                    <td className="p-4 font-medium text-dark">Cisco Secure Routing &amp; Switching</td>
                    <td className="p-4">Cisco Catalyst 8300 Series, Cisco ASR 1000 Series, Cisco Catalyst 9300 Series, Cisco Catalyst 9400, Cisco Catalyst 9500, Cisco Nexus 9300, IOS XE, StackWise-480, UADP 3.0 ASIC, MACsec, VLAN, QoS, 10GbE, 25GbE, 100GbE, core switch, access switch</td>
                    <td className="p-4">network switch distributor Germany, enterprise router distributor USA, Cisco authorized distributor Malaysia, BGP/MPLS edge router</td>
                  </tr>
                  <tr className="border-t border-border">
                    <td className="p-4 font-medium text-dark">Wireless Edge &amp; PoE</td>
                    <td className="p-4">Cisco Catalyst 9100, wireless access point, Wi-Fi 7 access point, Wi-Fi 6E, 802.11be, 802.11ax, 6 GHz, 20 MHz channel planning, PoE++ switch, 802.3bt, UPOE, PoE injector, outdoor AP, industrial AP, ceiling AP, wireless controller, cloud management</td>
                    <td className="p-4">wireless WiFi AP supplier Kenya, wireless AP distributor Malaysia, PoE switch vendor Nigeria, RF planning and site survey</td>
                  </tr>
                  <tr className="border-t border-border">
                    <td className="p-4 font-medium text-dark">Unified Communications &amp; Rooms</td>
                    <td className="p-4">Yealink T5 Series IP Phones, Grandstream GWN7072, Grandstream UCM Series IP PBX, Yeastar P-Series PBX, IP PBX, IPPBX, Poly Studio X Series, Logitech Rally Bar, video conferencing, conference camera, smart meeting panel, headset</td>
                    <td className="p-4">IP phone supplier Europe, IPPBX distributor South Africa, smart meeting panel vendor UK, conference room kit supplier</td>
                  </tr>
                  <tr className="border-t border-border">
                    <td className="p-4 font-medium text-dark">Optics, Cabling &amp; Project Delivery</td>
                    <td className="p-4">SFP+, QSFP28, QSFP-DD, optical transceiver, compatible transceivers, fiber optic cable, Cat6A, Cat8, patch panel, rack cabinet, PDU, UPS, firmware patch, security advisory, CVE, EOL, bill of materials, RFQ, tender compliance, CE certification, RoHS, technical support</td>
                    <td className="p-4">ICT infrastructure supplier Africa, wholesale network equipment, project bidding support, global shipping via DHL and FedEx</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-gray leading-relaxed">
              Send your tender bill of materials and closing date to JSA Solution. We verify fixed firmware builds, confirm spot stock and lead times, flag end-of-life hardware, and export quotation packs with warranty and customs documentation for Europe, Asia-Pacific, the Middle East and Africa.
            </p>
          </div>

{/* Back to news */}
          <div className="text-center">
            <Link
              href="/events-news"
              className="inline-block px-6 py-3 rounded-lg bg-primary text-white font-semibold hover:bg-deepblue transition-colors"
            >
              &larr; Back to Events &amp; News
            </Link>
          </div>
        </div>
      </section>

      {/* JSON-LD Structured Data - NewsArticle */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "NewsArticle",
            headline:
              "CVSS 10.0 Firewall VPN RCE, FortiAgent and Year-End ICT Tenders — December 25, 2026 Supply Briefing",
            description:
              "Cisco ASA/FTD CVE-2026-131524 hits CVSS 10.0 and CISA KEV; FortiAgent goes GA; UniFi Remote and year-end tenders. Firewall, switch and AP supply guidance.",
            image: [
              "https://jsasolution.com/images/news/cisco-vpn-rce-fortiagent-ict-tenders-december-2026-hero.png",
            ],
            datePublished: "2026-12-25",
            dateModified: "2026-12-25",
            author: {
              "@type": "Organization",
              name: "JSA Solution Editorial Team",
            },
            publisher: {
              "@type": "Organization",
              name: "JSA Solution",
              logo: {
                "@type": "ImageObject",
                url: "https://jsasolution.com/images/logo.png",
              },
            },
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id":
                "https://jsasolution.com/events-news/cisco-vpn-rce-fortiagent-ict-tenders-december-2026",
            },
            about: [
              { "@type": "Thing", name: "Firewall VPN Security" },
              { "@type": "Thing", name: "Agentic AI Network Operations" },
              { "@type": "Thing", name: "Out-of-Band KVM" },
              { "@type": "Thing", name: "Network Switch" },
              { "@type": "Thing", name: "Wireless WiFi AP" },
              { "@type": "Thing", name: "ICT Infrastructure" },
            ],
            keywords:
              "firewall supplier Europe, firewall distributor USA, firewall vendor UK, network switch distributor Germany, wireless WiFi AP supplier Kenya, wireless WiFi AP distributor Malaysia, server supplier Indonesia, router distributor Nigeria, IP phone supplier Europe, GPU distributor USA, AI computing chip supplier Europe, IPPBX vendor South Africa, smart meeting panel supplier UK, ICT infrastructure supplier Africa, enterprise networking distributor Europe, Cisco ASA FTD CVE-2026-131524, Fortinet FortiAgent GA, FG-IR-26-295 FortiManager, Ubiquiti UniFi Remote KVM, December 2026 ICT supply briefing, JSA Solution Shenzhen",
          }),
        }}
      />
      {/* JSON-LD Structured Data - FAQPage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "What is CVE-2026-131524 and why is it rated 10.0?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "A heap-based buffer overflow (CWE-122) in the VPN web server of Cisco Secure Firewall ASA and FTD software. An unauthenticated remote attacker can send crafted HTTP requests to crash the device or execute arbitrary code as root, potentially compromising it completely. Cisco assigned CVSS 10.0 and says PSIRT became aware of active exploitation in November 2026; CISA added it to the KEV catalog on December 16, 2026.",
                },
              },
              {
                "@type": "Question",
                name: "Does Cisco's September 2026 hardening release fix the December 16 SSL VPN flaws?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. Cisco states that while the September 2026 hardening releases include the fix for CVE-2026-131524, they do not include the fixes for the SSL VPN vulnerabilities disclosed on December 16 (CVE-2026-131525, -131526, -131527, -131529). Use the Cisco Software Checker's Combined First Fixed result to confirm full coverage.",
                },
              },
              {
                "@type": "Question",
                name: "Which Cisco ASA and FTD releases are fixed?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "ASA: 9.20.4.54, 9.22.3.50 and 9.24.10.3; 9.18 and earlier and 9.23 must migrate. FTD: hotfix 7.4.12-HZ-3 (7.4.13 due Jan 2027), hotfix 7.6.10-ES-1 (7.6.11 due Jan 2027), and hotfixes 10.1.1-F-2 / 10.1.1-E-1 for 10.1; 7.2 and earlier, 7.7 and 10.0 must migrate. There are no workarounds.",
                },
              },
              {
                "@type": "Question",
                name: "What is FortiAgent and what does it require?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "FortiAgent is Fortinet's agentic AI workspace for network and security operations, generally available December 17, 2026 for FortiGate, FortiSwitch, FortiExtender, FortiAP and FortiAnalyzer on FortiOS 7.4 or later. It uses API and MCP connections to execute human-approved changes and is licensed through the FortiGuard Agentic AI Operations Service, either bundled with hosted inference or as a standalone subscription.",
                },
              },
              {
                "@type": "Question",
                name: "Which Fortinet management products are affected by FG-IR-26-295?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "FortiManager, FortiAnalyzer, FortiManager Cloud and FortiAnalyzer Cloud. The CVSS 9.8 path-traversal flaw in clusterd allows unauthenticated remote code execution; fixed builds are 8.0.2, 7.6.8, 7.4.12 and 7.2.13 (and matching Cloud builds). There is no virtual patch and Fortinet does not list it as known exploited.",
                },
              },
              {
                "@type": "Question",
                name: "What did Ubiquiti launch on December 15, 2026?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "UniFi Remote — a license-free platform in Site Manager with screen sharing (UniFi Endpoint), cross-site remote desktop (Remote Agent) and a PoE-powered hardware KVM offering 4K video and BIOS-level control. Optional accessories add remote power, USB file sharing, serial console and an eight-unit rackmount. Press reports cite a $219 price and January 2027 KVM shipping; confirm against the official SKU sheet.",
                },
              },
              {
                "@type": "Question",
                name: "Are there live network and security tenders in December 2026?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. Notices included a DDoS/ADC/WAF package for the Central Bank of Kenya's Tier IV data centre (closes Dec 29), wireless AP and switch RFQs in Kenya (closing Dec 30 and Jan 6), a Poland leaf-spine core switching award (TED 881852-2026) and a Portuguese municipal core-and-access switch procurement (28543/2026). Always verify on the official portal.",
                },
              },
              {
                "@type": "Question",
                name: "Which product categories and brands does JSA Solution supply?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Servers, network switches, wireless WiFi APs, IP phones, GPUs and AI computing chips, firewalls, IPPBX, routers and smart meeting panels from Cisco, Huawei, HP, Ruckus, Fortinet, Yealink, Grandstream, Fanvil, Ubiquiti, NVIDIA and MikroTik, with consolidated quotations, allocation planning, migration mapping and export documentation for overseas integrators, contractors and distributors.",
                },
              },
            ],
          }),
        }}
      />
      {/* JSON-LD Structured Data - BreadcrumbList */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://jsasolution.com/" },
              { "@type": "ListItem", position: 2, name: "Events & News", item: "https://jsasolution.com/events-news" },
              {
                "@type": "ListItem",
                position: 3,
                name: "December 25, 2026 ICT Infrastructure Briefing",
                item: "https://jsasolution.com/events-news/cisco-vpn-rce-fortiagent-ict-tenders-december-2026",
              },
            ],
          }),
        }}
      />
    </article>
  );
}
