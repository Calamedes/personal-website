// content.js — site content as plain JS objects so they're easy to edit.

window.SITE = {
  name: "Scott Harper",
  handle: "Calamedes",
  role: "GRC Professional & Writer",
  location: "Cybersecurity Governance",
  email: "merrick1507@gmail.com",
  socials: {
    linkedin: "https://www.linkedin.com/in/scott-harper-0/",
    github: "https://github.com/Calamedes",
    medium: "https://medium.com/@mscottharper",
  },

  // Hero / About prose
  tagline: "Cybersecurity GRC, written from the inside.",
  intro: [
    "I’m Scott Harper — or Calamedes, depending on where you find me.",
    "By day I work in cybersecurity GRC, building and maintaining security governance from the inside. My background spans the full stack — SOC operations, incident response, governance, and compliance — which gives me a practitioner’s understanding of the systems I’m now helping to govern. I’ve worked across SOC 2, ISO 27001, FedRAMP, and PCI DSS.",
    "By night I’m an avid gamer — which turns out to be less of a contrast than it sounds. Games have always had to design for adversarial users: players who probe, exploit, and push systems in ways no rule set fully anticipated. As AI reshapes both the gaming industry and enterprise security, that problem is becoming central to both fields simultaneously. Good governance isn’t the bureaucratic layer on top of that challenge — it’s one of the few tools we have for navigating it responsibly.",
    "I write about that intersection here, as Calamedes. Precisely, I hope. Occasionally with humor. I work in both English and Hebrew.",
  ],

  thesis: {
    kicker: "Working thesis",
    body: "Security is a problem gaming solved first. The threat models behind MMORPGs and enterprise security are asking the same question — just in different languages.",
  },

  skills: [
    { label: "Risk Assessment & Management", kind: "core" },
    { label: "Compliance Auditing", kind: "core" },
    { label: "Security Frameworks", kind: "core" },
    { label: "Policy & Procedure Development", kind: "core" },
    { label: "Governance", kind: "core" },
    { label: "Gap Analysis", kind: "core" },
    { label: "Incident Response", kind: "core" },
    { label: "Security Awareness & Training", kind: "core" },
  ],

  frameworks: [
    "SOC 2 Type II",
    "ISO 27001 / 27017 / 27018 / 27701",
    "PCI DSS v4.0.1",
    "FedRAMP Moderate",
    "IRAP",
  ],

  experience: [
    {
      role: "GRC Professional",
      org: "Orca Security",
      start: "Jul 2024",
      end: "Present",
      current: true,
      summary:
        "Own Orca’s security compliance program across concurrent frameworks — SOC 2 Type II, ISO 27001/27017/27018/27701, PCI DSS v4.0.1, FedRAMP Moderate, and IRAP.",
      bullets: [
        "Upgraded the corporate risk register into a live risk management regime; led mitigation with stakeholders from executives to engineering.",
        "Built and maintain an extensive control evidence library and internal knowledgebase that powers automations from RFI fulfillment to internal queries.",
        "Driving sales enablement through a self-built RFP/RFI library and direct customer assurance support.",
        "Building GRC automation tooling — evidence pipelines, audit-ready dashboards, workflow triggers — to reduce manual compliance overhead at scale.",
        "Lead internal security awareness with annual training and continual phishing campaigns; act as the internal SME for InfoSec, compliance, and risk.",
      ],
      tags: ["SOC 2", "ISO 27001", "PCI DSS", "FedRAMP", "IRAP", "Risk", "Governance", "Policy", "Knowledgebase", "Automation", "Awareness Training"],
    },
    {
      role: "GRC Consultant / CISOaaS",
      org: "HUB Security",
      start: "Jan 2023",
      end: "Jul 2024",
      summary:
        "Acted as virtual CISO for Cloud and Fintech clients, successfully guiding organisations through SOC 2, ISO 27001/27701/27017/27018/27799, PCI DSS v3.2.1 & v4, FedRAMP, and PIPEDA audits.",
      bullets: [
        "Defined cybersecurity policies and conducted risk assessments.",
        "Maintained framework kits aligned to evolving regulatory demands.",
      ],
      tags: ["vCISO", "CISOaaS", "Cloud", "Fintech", "InfoSec Compliance", "Risk Management", "Auditing", "Awareness Training"],
    },
    {
      role: "CyOps Analyst",
      org: "Cynet Security",
      start: "Oct 2021",
      end: "Jan 2023",
      summary:
        "Handled security cases end-to-end from alert triage through incident response. Analysed Windows-based malware including maldocs, scripts, and ransomware.",
      bullets: [
        "Focused on endpoint protection while covering network and application security.",
        "Trained incoming analysts on EDR operations.",
      ],
      tags: ["SOC", "IR", "EDR", "Malware"],
    },
    {
      role: "IT Help Desk",
      org: "wisdom-tech",
      start: "Mar 2021",
      end: "May 2021",
      summary:
        "Troubleshot system and network connectivity issues; handled hardware and software maintenance.",
      bullets: [],
      tags: ["IT Support", "Networking", "Hardware", "Helpdesk"],
    },
    {
      role: "AML Officer (MLRO)",
      org: "Braund Card Ltd",
      start: "May 2017",
      end: "Dec 2019",
      summary:
        "Primary contact for all AML and legal compliance matters. Designed and maintained the company’s risk management regimes.",
      bullets: [
        "Wrote and implemented AML and ethics policies.",
        "Analysed the effectiveness of fraud and chargeback controls.",
      ],
      tags: ["AML", "Compliance"],
    },
  ],

  writing: [
    {
      title: "Three Druids Walk Into a Bar",
      url: "https://medium.com/@mscottharper/three-druids-walk-into-a-bar-a64e60e0ca2e",
      date: "May 18, 2026",
      series: "Gaming Security · Part 1",
      featured: true,
      dek: "Why gaming security is a discipline in its own right — and no longer a niche topic. A GRC practitioner’s case that the threat models behind MMORPGs and enterprise security are asking the same question, just in different languages.",
      tags: ["Gaming", "Security", "GRC"],
    },
    {
      title: "Qubits and Cats: My Notes on Learning Quantum Computing",
      url: "https://medium.com/@mscottharper/qubits-and-cats-my-notes-on-learning-quantum-computing-fe34c08ed2f6",
      date: "Jan 11, 2025",
      dek: "A GRC practitioner’s field notes on quantum computing — written without a CS degree, a physics background, or any pretense of having it all figured out. Covers qubits, superposition, gates, and why the hardest problem isn’t the math; it’s keeping the chip cold enough to work.",
      tags: ["Quantum", "Learning"],
    },
    {
      title: "The Case For Limiting Dungeon Requests in World of Warcraft",
      url: "https://medium.com/@mscottharper/the-case-for-limiting-dungeon-requests-in-world-of-warcraft-6f1dfe2b9a90",
      date: "Nov 18, 2024",
      dek: "WoW’s Group Finder caps players at 5 simultaneous applications — a design choice meant to reduce spam that instead creates a quiet purgatory where leaders ghost applicants and nobody can move on. A breakdown and a proposal to fix it by making leaders pay a small cost for bad behavior.",
      tags: ["Game Design", "Systems"],
    },
    {
      title: "Private Servers: When Good Games Get an “Evil Twin”",
      url: "https://medium.com/@mscottharper/private-servers-when-good-games-get-an-evil-twin-edf4de5e8861",
      date: "Sep 17, 2024",
      dek: "Private servers are piracy — but they’re also a signal. When 279,000 players signed a petition for an illegal WoW server, Blizzard eventually listened. Meanwhile, Guild Wars 2 has never had a meaningful private server scene, and the reasons why say everything about how to treat your players.",
      tags: ["Gaming", "Policy"],
    },
    {
      title: "AI for the Masses",
      url: "https://medium.com/@mscottharper/ai-for-the-masses-76bf50aec1f6",
      date: "Sep 13, 2024",
      dek: "Pandora’s box is already open — so let’s figure out how to use it responsibly. A security professional’s plain-language take on AI: the privacy traps people walk into, the IP questions nobody has answered yet, and why the cybersecurity arms race just got steroids on both sides.",
      tags: ["AI", "Security"],
    },
    {
      title: "The Story of In-Game Advertising",
      url: "https://medium.com/@mscottharper/the-story-of-in-game-advertising-478a1c3b78c0",
      date: "Sep 13, 2022",
      dek: "In-game ads aren’t just immersion-breaking annoyances — they’re small programs loaded onto your device without explicit consent. A look at the economics behind targeted in-game advertising, the adware and trojans hiding inside F2P monetization loops.",
      tags: ["Gaming", "Adtech"],
    },
    {
      title: "Breaking Down Genshin Impact’s Ransomware Attack",
      url: "https://medium.com/@mscottharper/breaking-down-genshin-impacts-ransomware-attack-e78eda3ce4d3",
      date: "Sep 5, 2022",
      dek: "A signed anti-cheat driver left on machines after Genshin Impact is uninstalled became the weapon of choice in a 2022 ransomware attack. The driver was used at the kernel level to kill antivirus services — turning a game’s own cheat protection against the players it was meant to defend.",
      tags: ["Malware", "Gaming", "Case Study"],
    },
    {
      title: "Nintendo Switch Malware Idea",
      url: "https://medium.com/@mscottharper/nintendo-switch-malware-idea-c3d7a73d3c7a",
      date: "Sep 5, 2022",
      dek: "How would malware actually work on a Nintendo Switch? Covers the Horizon OS microkernel, Tegra chipset vulnerabilities, and the attack surface hiding in the console’s social features — with an honest footnote about where my knowledge runs out.",
      tags: ["Thought Experiment", "Gaming"],
    },
    {
      title: "All Your Cheats Are Belong to Us",
      url: "https://medium.com/@mscottharper/all-your-cheats-are-belong-to-us-69acd5751ba3",
      date: "Aug 12, 2021",
      dek: "Cheating has been part of video games since someone slowed the opponent’s paddle in Pong. A breakdown of how anti-cheat technology actually works — client-side agents, server-side rule engines, and network traffic analysis — and why the arms race never really ends.",
      tags: ["Anti-Cheat", "Gaming"],
    },
    {
      title: "Let’s Talk Bots: What to Do When You Don’t Know What You’re Doing",
      url: "https://medium.com/@mscottharper/lets-talk-bots-4885d801c21b",
      date: "Aug 8, 2021",
      dek: "Roughly 20% of all internet traffic comes from bad bots — software doing at machine speed what no human could. From aimbots and ticket scalpers to spam trojans and DDoS floods, a plain-language guide.",
      tags: ["Bots", "Web"],
    },
  ],

  projects: [
    {
      name: "BRANN",
      status: "In progress",
      summary: "Details coming soon.",
      tags: [],
    },
  ],
};
