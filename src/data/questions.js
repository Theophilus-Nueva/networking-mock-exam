import { questionsPart1 } from './questionsPart1';
import { questionsPart2 } from './questionsPart2';
import { questionsPart3 } from './questionsPart3';

export const CATEGORIES = [
  {
    id: 'switching-vlans',
    title: 'Switching, VLANs & Inter-VLAN Routing',
    shortTitle: 'Switching & VLANs',
    modules: 'Modules 1–4',
    moduleRange: [1, 4],
    accent: '#1877b6',
    bg: '#e8f4fc',
    tags: ['Basic Config', 'Switching', 'VLANs', 'Inter-VLAN']
  },
  {
    id: 'redundant-networks',
    title: 'Redundant Networks (STP & EtherChannel)',
    shortTitle: 'Redundant Networks',
    modules: 'Modules 5–6',
    moduleRange: [5, 6],
    accent: '#1877b6',
    bg: '#e8f4fc',
    tags: ['STP', 'RSTP', 'EtherChannel', 'LACP / PAgP']
  },
  {
    id: 'available-reliable',
    title: 'Available & Reliable Networks',
    shortTitle: 'DHCP & FHRP',
    modules: 'Modules 7–9',
    moduleRange: [7, 9],
    accent: '#1877b6',
    bg: '#e8f4fc',
    tags: ['DHCPv4', 'SLAAC', 'DHCPv6', 'HSRP / FHRP']
  },
  {
    id: 'security-wlans',
    title: 'L2 Security & Wireless LANs',
    shortTitle: 'Security & WLANs',
    modules: 'Modules 10–13',
    moduleRange: [10, 13],
    accent: '#1877b6',
    bg: '#e8f4fc',
    tags: ['LAN Attacks', 'Port Security', 'WLANs', 'WLC & WPA2']
  },
  {
    id: 'routing-static',
    title: 'Routing Concepts & Static Routing',
    shortTitle: 'Routing & Static Routes',
    modules: 'Modules 14–16',
    moduleRange: [14, 16],
    accent: '#1877b6',
    bg: '#e8f4fc',
    tags: ['Routing Table', 'IPv4/IPv6 Static', 'Floating Routes', 'Troubleshooting']
  }
];

function resolveCategory(topic) {
  const match = typeof topic === 'string' ? topic.match(/(\d+)/) : null;
  const modNum = match ? Number(match[1]) : 1;
  const cat = CATEGORIES.find(
    (c) => modNum >= c.moduleRange[0] && modNum <= c.moduleRange[1]
  );
  return {
    module: modNum,
    category: cat ? cat.id : CATEGORIES[0].id
  };
}

export const allQuestions = [
  ...questionsPart1,
  ...questionsPart2,
  ...questionsPart3
].map((q) => ({
  ...q,
  ...resolveCategory(q.topic)
}));
