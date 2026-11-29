import q1Exhibit from '../assets/exhibits/q1.png';
import q2Exhibit from '../assets/exhibits/q2.png';
import q3Exhibit from '../assets/exhibits/q3.jpg';
import q5Exhibit from '../assets/exhibits/q5.png';
import q8Exhibit from '../assets/exhibits/q8.jpg';
import q9Exhibit from '../assets/exhibits/q9.png';
import q14Exhibit from '../assets/exhibits/q14.png';
import q17Exhibit from '../assets/exhibits/q17.png';
import q21Exhibit from '../assets/exhibits/q21.jpg';
import q23Exhibit from '../assets/exhibits/q23.png';
import q25Exhibit from '../assets/exhibits/q25.png';
import q29Exhibit from '../assets/exhibits/q29.png';
import q32Exhibit from '../assets/exhibits/q32.png';
import q42Exhibit from '../assets/exhibits/q42.png';
import q44Exhibit from '../assets/exhibits/q44.png';
import q45Exhibit from '../assets/exhibits/q45.png';
import q53Exhibit from '../assets/exhibits/q53.png';
import q54Exhibit from '../assets/exhibits/q54.png';
import q56Exhibit from '../assets/exhibits/q56.png';
import q57Exhibit from '../assets/exhibits/q57.png';

export const questionsPart1 = [
  {
    id: 1,
    type: 'single',
    question: 'Refer to the exhibit. What will router R1 do with a packet that has a destination IPv6 address of 2001:db8:cafe:5::1?',
    exhibit: q1Exhibit,
    options: [
      'forward the packet out GigabitEthernet0/0',
      'drop the packet',
      'forward the packet out GigabitEthernet0/1',
      'forward the packet out Serial0/0/0'
    ],
    answer: [3],
    topic: 'Topic 14.4.9',
    explanation: 'The route ::/0 is the compressed form of the 0000:0000:0000:0000:0000:0000:0000:0000/0 default route. The default route is used if a more specific route is not found in the routing table.'
  },
  {
    id: 2,
    type: 'single',
    question: 'Refer to the exhibit. Currently router R1 uses an EIGRP route learned from Branch2 to reach the 10.10.0.0/16 network. Which floating static route would create a backup route to the 10.10.0.0/16 network in the event that the link between R1 and Branch2 goes down?',
    exhibit: q2Exhibit,
    options: [
      'ip route 10.10.0.0 255.255.0.0 Serial 0/0/0 100',
      'ip route 10.10.0.0 255.255.0.0 209.165.200.226 100',
      'ip route 10.10.0.0 255.255.0.0 209.165.200.225 100',
      'ip route 10.10.0.0 255.255.0.0 209.165.200.225 50'
    ],
    answer: [2],
    topic: 'Topic 15.4.1',
    explanation: 'A floating static route needs to have an administrative distance that is greater than the administrative distance of the active route in the routing table. Router R1 is using an EIGRP route which has an administrative distance of 90 to reach the 10.10.0.0/16 network. To be a backup route the floating static route must have an administrative distance greater than 90 and have a next hop address corresponding to the serial interface IP address of Branch1.'
  },
  {
    id: 3,
    type: 'single',
    question: 'Refer to the exhibit. R1 was configured with the static route command ip route 209.165.200.224 255.255.255.224 S0/0/0 and consequently users on network 172.16.0.0/16 are unable to reach resources on the Internet. How should this static route be changed to allow user traffic from the LAN to reach the Internet?',
    exhibit: q3Exhibit,
    exhibitCaption: 'CCNA 2 v7 Switching Routing and Wireless Essentials-Version-Final-Answers-3',
    options: [
      'Add an administrative distance of 254.',
      'Change the destination network and mask to 0.0.0.0 0.0.0.0',
      'Change the exit interface to S0/0/1.',
      'Add the next-hop neighbor address of 209.165.200.226.'
    ],
    answer: [1],
    topic: 'Topic 15.3.1',
    explanation: 'The static route on R1 has been incorrectly configured with the wrong destination network and mask. The correct destination network and mask is 0.0.0.0 0.0.0.0.'
  },
  {
    id: 4,
    type: 'single',
    question: 'Which option shows a correctly configured IPv4 default static route?',
    options: [
      'ip route 0.0.0.0 255.255.255.0 S0/0/0',
      'ip route 0.0.0.0 0.0.0.0 S0/0/0',
      'ip route 0.0.0.0 255.255.255.255 S0/0/0',
      'ip route 0.0.0.0 255.0.0.0 S0/0/0'
    ],
    answer: [1],
    topic: 'Topic 15.3.1',
    explanation: 'The static route ip route 0.0.0.0 0.0.0.0 S0/0/0 is considered a default static route and will match all destination networks.'
  },
  {
    id: 5,
    type: 'single',
    question: 'Refer to the exhibit. Which static route command can be entered on R1 to forward traffic to the LAN connected to R2?',
    exhibit: q5Exhibit,
    exhibitCaption: 'CCNA 2 v7 Switching Routing and Wireless Essentials-Version-Final-Answers-5',
    options: [
      'ipv6 route 2001:db8:12:10::/64 S0/0/0',
      'ipv6 route 2001:db8:12:10::/64 S0/0/1 fe80::2',
      'ipv6 route 2001:db8:12:10::/64 S0/0/0 fe80::2',
      'ipv6 route 2001:db8:12:10::/64 S0/0/1 2001:db8:12:10::1'
    ],
    answer: [1],
    topic: 'Topic 15.2.6',
    explanation: 'A fully specified static route must be used when the next hop is an IPv6 link-local address because link-local addresses are not contained in the IPv6 routing table and are only unique to a specific link, requiring the exit interface to be explicitly identified so the router knows which network segment the address belongs to.'
  },
  {
    id: 6,
    type: 'single',
    question: 'What is a method to launch a VLAN hopping attack?',
    options: [
      'introducing a rogue switch and enabling trunking',
      'sending spoofed native VLAN information',
      'sending spoofed IP addresses from the attacking host',
      'flooding the switch with MAC addresses'
    ],
    answer: [0],
    topic: 'Topic 10.5.2',
    explanation: 'A VLAN hopping attack enables traffic from one VLAN to be seen by another without the aid of a router by configuring a host or rogue switch to spoof Dynamic Trunking Protocol (DTP) signaling, which exploits switch ports that have the automatic trunking feature enabled by default to establish an unauthorized trunk link and grant the attacker access to all VLANs on the switch.'
  },
  {
    id: 7,
    type: 'single',
    question: 'A cybersecurity analyst is using the macof tool to evaluate configurations of switches deployed in the backbone network of an organization. Which type of LAN attack is the analyst targeting during this evaluation?',
    options: [
      'VLAN hopping',
      'DHCP spoofing',
      'MAC address table overflow',
      'VLAN double-tagging'
    ],
    answer: [2],
    topic: 'Topic 10.4.2',
    explanation: 'Macof is a network attack tool and is mainly used to flood LAN switches with MAC addresses.'
  },
  {
    id: 8,
    type: 'single',
    question: 'Refer to the exhibit. A network administrator is configuring a router as a DHCPv6 server. The administrator issues a show ipv6 dhcp pool command to verify the configuration. Which statement explains the reason that the number of active clients is 0?',
    exhibit: q8Exhibit,
    options: [
      'The default gateway address is not provided in the pool.',
      'No clients have communicated with the DHCPv6 server yet.',
      'The IPv6 DHCP pool configuration has no IPv6 address range specified.',
      'The state is not maintained by the DHCPv6 server under stateless DHCPv6 operation.'
    ],
    answer: [3],
    topic: 'Topic 8.3.2',
    explanation: 'Under the stateless DHCPv6 configuration, indicated by the command ipv6 nd other-config-flag, the DHCPv6 server does not maintain the state information, because client IPv6 addresses are not managed by the DHCP server. Because the clients will configure their IPv6 addresses by combining the prefix/prefix-length and a self-generated interface ID, the ipv6 dhcp pool configuration does not need to specify the valid IPv6 address range. And because clients will use the link-local address of the router interface as the default gateway address, the default gateway address is not necessary.'
  },
  {
    id: 9,
    type: 'single',
    question: 'Refer to the exhibit. A network administrator configured routers R1 and R2 as part of HSRP group 1. After the routers have been reloaded, a user on Host1 complained of lack of connectivity to the Internet. The network administrator issued the show standby brief command on both routers to verify the HSRP operations. In addition, the administrator observed the ARP table on Host1. Which entry should be seen in the ARP table on Host1 in order to gain connectivity to the Internet?',
    exhibit: q9Exhibit,
    options: [
      'the virtual IP address and the virtual MAC address for the HSRP group 1',
      'the virtual IP address of the HSRP group 1 and the MAC address of R1',
      'the virtual IP address of the HSRP group 1 and the MAC address of R2',
      'the IP address and the MAC address of R1'
    ],
    answer: [0],
    topic: 'Topic 9.1.2',
    explanation: 'Hosts will send an ARP request to the default gateway which is the virtual IP address. ARP replies from the HSRP routers contain the virtual MAC address. The host ARP tables will contain a mapping of the virtual IP to the virtual MAC.'
  },
  {
    id: 10,
    type: 'matching',
    matchingStyle: 'grouped',
    question: 'Match the forwarding characteristic to its type. (Not all options are used.)',
    items: [
      { id: 'c1', text: 'appropriate for high performance computing applications' },
      { id: 'c2', text: 'error checking before forwarding' },
      { id: 'c3', text: 'forwarding process can begin after receiving the destination address' },
      { id: 'c4', text: 'forwarding process only begins after receiving the entire frame' },
      { id: 'c5', text: 'may forward invalid frames' },
      { id: 'c6', text: 'only forwards valid frames' }
    ],
    groups: [
      {
        id: 'cut-through',
        label: 'cut-through',
        slots: 3,
        correctItems: ['c1', 'c3', 'c5']
      },
      {
        id: 'store-and-forward',
        label: 'store-and-forward',
        slots: 3,
        correctItems: ['c2', 'c4', 'c6']
      }
    ],
    topic: 'Topic 2.1.5',
    explanation: 'Cut-through switching begins forwarding after receiving the destination MAC address, is suitable for high-performance computing applications, and may forward invalid frames. Store-and-forward switching waits for the entire frame, performs FCS error checking before forwarding, and only forwards valid frames.'
  },
  {
    id: 11,
    type: 'single',
    question: 'Which statement is correct about how a Layer 2 switch determines how to forward frames?',
    options: [
      'Frame forwarding decisions are based on MAC address and port mappings in the CAM table.',
      'Only frames with a broadcast destination address are forwarded out all active switch ports.',
      'Unicast frames are always forwarded regardless of the destination MAC address.',
      'Cut-through frame forwarding ensures that invalid frames are always dropped.'
    ],
    answer: [0],
    topic: 'Topic 2.1.2',
    explanation: 'Cut-through frame forwarding reads up to only the first 22 bytes of a frame, which excludes the frame check sequence and thus invalid frames may be forwarded. In addition to broadcast frames, frames with a destination MAC address that is not in the CAM are also flooded out all active ports. Unicast frames are not always forwarded. Received frames with a destination MAC address that is associated with the switch port on which it is received are not forwarded because the destination exists on the network segment connected to that port.'
  },
  {
    id: 12,
    type: 'single',
    question: 'Which statement describes a result after multiple Cisco LAN switches are interconnected?',
    options: [
      'The broadcast domain expands to all switches.',
      'One collision domain exists per switch.',
      'There is one broadcast domain and one collision domain per switch.',
      'Frame collisions increase on the segments connecting the switches.',
      'Unicast frames are always forwarded regardless of the destination MAC address.'
    ],
    answer: [0],
    topic: 'Topic 2.2.2',
    explanation: 'In Cisco LAN switches, the microsegmentation makes it possible for each port to represent a separate segment and thus each switch port represents a separate collision domain. This fact will not change when multiple switches are interconnected. However, LAN switches do not filter broadcast frames. A broadcast frame is flooded to all ports. Interconnected switches form one big broadcast domain.'
  },
  {
    id: 13,
    type: 'matching',
    question: 'Match the link state to the interface and protocol status. (Not all options are used.)',
    items: [
      { id: 'disabled', text: 'disabled' },
      { id: 'l1', text: 'Layer 1 problem' },
      { id: 'l2', text: 'Layer 2 problem' },
      { id: 'op', text: 'operational' }
    ],
    targets: [
      { id: 't1', prompt: 'administratively down', correctItemId: 'disabled' },
      { id: 't2', prompt: 'down/down', correctItemId: 'l1' },
      { id: 't3', prompt: 'up/disabled', correctItemId: null },
      { id: 't4', prompt: 'up/down', correctItemId: 'l2' },
      { id: 't5', prompt: 'up/up', correctItemId: 'op' }
    ],
    topic: 'Topic 1.2.6',
    explanation: 'Layer 1 problem -> down/down; Layer 2 problem -> up/down; Disabled -> administratively down; Operational -> up/up.'
  },
  {
    id: 14,
    type: 'single',
    question: 'Refer to the exhibit. How is a frame sent from PCA forwarded to PCC if the MAC address table on switch SW1 is empty?',
    exhibit: q14Exhibit,
    options: [
      'SW1 forwards the frame directly to SW2. SW2 floods the frame to all ports connected to SW2, excluding the port through which the frame entered the switch.',
      'SW1 floods the frame on all ports on the switch, excluding the interconnected port to switch SW2 and the port through which the frame entered the switch.',
      'SW1 floods the frame on all ports on SW1, excluding the port through which the frame entered the switch.',
      'SW1 drops the frame because it does not know the destination MAC address.'
    ],
    answer: [2],
    topic: 'Topic 2.1.3',
    explanation: 'When a switch powers on, the MAC address table is empty. The switch builds the MAC address table by examining the source MAC address of incoming frames. The switch forwards based on the destination MAC address found in the frame header. If a switch has no entries in the MAC address table or if the destination MAC address is not in the switch table, the switch will forward the frame out all ports except the port that brought the frame into the switch.'
  },
  {
    id: 15,
    type: 'single',
    question: 'An administrator is trying to remove configurations from a switch. After using the command erase startup-config and reloading the switch, the administrator finds that VLANs 10 and 100 still exist on the switch. Why were these VLANs not removed?',
    options: [
      'Because these VLANs are stored in a file that is called vlan.dat that is located in flash memory, this file must be manually deleted.',
      'These VLANs cannot be deleted unless the switch is in VTP client mode.',
      'These VLANs are default VLANs that cannot be removed.',
      'These VLANs can only be removed from the switch by using the no vlan 10 and no vlan 100 commands.'
    ],
    answer: [0],
    topic: 'Topic 3.3.10',
    explanation: 'Standard range VLANs (1-1005) are stored in a file that is called vlan.dat that is located in flash memory. Erasing the startup configuration and reloading a switch does not automatically remove these VLANs. The vlan.dat file must be manually deleted from flash memory and then the switch must be reloaded.'
  },
  {
    id: 16,
    type: 'matching',
    question: 'Match the description to the correct VLAN type. (Not all options are used.)',
    items: [
      { id: 'default', text: 'default VLAN' },
      { id: 'mgmt', text: 'management VLAN' },
      { id: 'data', text: 'data VLANs' },
      { id: 'native', text: 'native VLAN' }
    ],
    targets: [
      { id: 't1', prompt: 'configured to carry user generated traffic', correctItemId: 'data' },
      { id: 't2', prompt: 'all switch ports are assigned to this VLAN after initial bootup of the switch', correctItemId: 'default' },
      { id: 't3', prompt: 'carries untagged traffic', correctItemId: 'native' },
      { id: 't4', prompt: 'an IP address and subnet mask are assigned to this VLAN, allowing the switch to be accessed by HTTP, Telnet, SSH, or SNMP', correctItemId: 'mgmt' },
      { id: 't5', prompt: 'only accessible by the network administrator', correctItemId: null }
    ],
    topic: 'Topic 3.1.3',
    explanation: 'A data VLAN is configured to carry user-generated traffic. A default VLAN is the VLAN where all switch ports belong after the initial boot up of a switch loading the default configuration. A native VLAN is assigned to an 802.1Q trunk port, and untagged traffic is placed on it. A management VLAN is any VLAN that is configured to access the management capabilities of a switch. An IP address and subnet mask are assigned to it, allowing the switch to be managed via HTTP, Telnet, SSH, or SNMP.'
  },
  {
    id: 17,
    type: 'single',
    question: 'Refer to the exhibit. A network administrator has connected two switches together using EtherChannel technology. If STP is running, what will be the end result?',
    exhibit: q17Exhibit,
    options: [
      'STP will block one of the redundant links.',
      'The switches will load balance and utilize both EtherChannels to forward packets.',
      'The resulting loop will create a broadcast storm.',
      'Both port channels will shutdown.'
    ],
    answer: [0],
    topic: 'Topic 6.1.3',
    explanation: 'Cisco switches support two protocols for negotiating a channel between two switches: LACP and PAgP. PAgP is Cisco-proprietary. In the topology shown, the switches are connected to each other using redundant links. By default, STP is enabled on switch devices. STP will block redundant links to prevent loops.'
  },
  {
    id: 18,
    type: 'single',
    question: 'What is a secure configuration option for remote access to a network device?',
    options: [
      'Configure an ACL and apply it to the VTY lines.',
      'Configure 802.1x.',
      'Configure SSH.',
      'Configure Telnet.'
    ],
    answer: [2],
    topic: 'Topic 1.3.2',
    explanation: 'Secure Shell (SSH) is a secure protocol that provides an encrypted management connection to a remote device by using strong encryption for both the authentication process and the data transmitted between devices, making it the secure replacement for Telnet which transmits information in insecure plaintext.'
  },
  {
    id: 19,
    type: 'single',
    question: 'Which wireless encryption method is the most secure?',
    options: [
      'WPA2 with AES',
      'WPA2 with TKIP',
      'WEP',
      'WPA'
    ],
    answer: [0],
    topic: 'Topic 12.7.4',
    explanation: 'IEEE 802.11i and WPA2 both use the Advanced Encryption Standard (AES) for encryption. AES is currently considered the strongest encryption protocol. WPA2 does not use TKIP (Temporal Key Integrity Protocol). It is WPA that uses TKIP. Although WPA provides stronger encryption than WEP, it is not as strong as WPA2 (AES).'
  },
  {
    id: 20,
    type: 'single',
    question: 'After attaching four PCs to the switch ports, configuring the SSID and setting authentication properties for a small office network, a technician successfully tests the connectivity of all PCs that are connected to the switch and WLAN. A firewall is then configured on the device prior to connecting it to the Internet. What type of network device includes all of the described features?',
    options: [
      'firewall appliance',
      'wireless router',
      'switch',
      'standalone wireless access point'
    ],
    answer: [1],
    topic: 'Topic 12.2.3',
    explanation: 'A wireless router is an integrated device that combines the functionality of a switch to interconnect wired PCs, an access point to provide wireless connectivity via a configured SSID, and a router to serve as a default gateway for internet access while also providing built-in firewall and security features to protect the local network.'
  },
  {
    id: 21,
    type: 'single',
    question: 'Refer to the exhibit. Host A has sent a packet to host B. What will be the source MAC and IP addresses on the packet when it arrives at host B?',
    exhibit: q21Exhibit,
    exhibitCaption: 'CCNA 2 v7 Switching Routing and Wireless Essentials-Version-Final-Answers-21',
    options: [
      'Source MAC: 00E0.FE91.7799\nSource IP: 10.1.1.10',
      'Source MAC: 00E0.FE10.17A3\nSource IP: 10.1.1.10',
      'Source MAC: 00E0.FE10.17A3\nSource IP: 192.168.1.1',
      'Source MAC: 00E0.FE91.7799\nSource IP: 10.1.1.1',
      'Source MAC: 00E0.FE91.7799\nSource IP: 192.168.1.1'
    ],
    answer: [0],
    topic: 'Topic 14.2.2',
    explanation: 'As a packet traverses the network, the Layer 2 addresses will change at every hop as the packet is de-encapsulated and re-encapsulated, but the Layer 3 addresses will remain the same.'
  },
  {
    id: 22,
    type: 'single',
    question: 'Which statement is true about an EtherChannel link between two switches?',
    options: [
      'Spanning Tree Protocol views the physical links in an EtherChannel as one logical connection.',
      'An EtherChannel can bundle up to a maximum of 16 active full-duplex ports simultaneously.',
      'Interfaces bundled in an EtherChannel can operate at different speeds and duplex modes.',
      'Configuration changes applied to an individual physical port automatically apply to the port channel interface.'
    ],
    answer: [0],
    topic: 'Topic 6.1.2',
    explanation: 'EtherChannel aggregates multiple physical links into a single logical link (Port-channel). STP treats the entire bundle as a single logical interface, preventing STP from blocking redundant physical links within the bundle. Note: Question #22 is omitted in the original ITExamAnswers numbering (which jumps from 21 to 23) and is included here to complete all 1–174 questions.'
  },
  {
    id: 23,
    type: 'single',
    question: 'Refer to the exhibit. In addition to static routes directing traffic to networks 10.10.0.0/16 and 10.20.0.0/16, Router HQ is also configured with the following command:\n\nip route 0.0.0.0 0.0.0.0 serial 0/1/1\n\nWhat is the purpose of this command?',
    exhibit: q23Exhibit,
    options: [
      'Packets that are received from the Internet will be forwarded to one of the LANs connected to R1 or R2.',
      'Packets with a destination network that is not 10.10.0.0/16 or is not 10.20.0.0/16 or is not a directly connected network will be forwarded to the Internet.',
      'Packets from the 10.10.0.0/16 network will be forwarded to network 10.20.0.0/16, and packets from the 10.20.0.0/16 network will be forwarded to network 10.10.0.0/16.',
      'Packets that are destined for networks that are not in the routing table of HQ will be dropped.'
    ],
    answer: [1],
    topic: 'Topic 15.3.1',
    explanation: 'The command ip route 0.0.0.0 0.0.0.0 serial 0/1/1 configures a default static route, also known as a quad-zero route, which serves as a gateway of last resort by matching all packets that do not have a more specific entry in the routing table, ensuring that traffic destined for unknown remote networks like the Internet is forwarded out the specified serial interface instead of being dropped.'
  },
  {
    id: 24,
    type: 'single',
    question: 'What protocol or technology disables redundant paths to eliminate Layer 2 loops?',
    options: [
      'VTP',
      'STP',
      'EtherChannel',
      'DTP'
    ],
    answer: [1],
    topic: 'Topic 5.1.2',
    explanation: 'Spanning Tree Protocol (STP) is a loop-prevention network protocol specifically designed to eliminate Layer 2 loops in redundant switched networks by intentionally identifying and blocking redundant physical paths to ensure that only one logical path exists between any two devices at a time, while still maintaining the ability to automatically unblock those paths if an active link fails.'
  },
  {
    id: 25,
    type: 'single',
    question: 'Refer to the exhibit. Based on the exhibited configuration and output, why is VLAN 99 missing?',
    exhibit: q25Exhibit,
    exhibitCaption: 'CCNA 2 v7 Switching Routing and Wireless Essentials-Version-Final-Answers-25',
    options: [
      'because VLAN 99 is not a valid management VLAN',
      'because there is a cabling problem on VLAN 99',
      'because VLAN 1 is up and there can only be one management VLAN on the switch',
      'because VLAN 99 has not yet been created'
    ],
    answer: [3],
    topic: 'Topic 4.4.3',
    explanation: 'VLAN 99 is the management VLAN and must be added to the VLAN database before it will appear in the show vlan output. To do so, enter the following commands:\nSw1(config)# vlan 99\nSw1(config-vlan)# name Management\nSW1(config-vlan)# exit'
  },
  {
    id: 26,
    type: 'multiple',
    chooseCount: 2,
    question: 'Which two VTP modes allow for the creation, modification, and deletion of VLANs on the local switch? (Choose two.)',
    options: [
      'client',
      'master',
      'distribution',
      'slave',
      'server',
      'transparent'
    ],
    answer: [4, 5],
    topic: 'Topic 3.3.1',
    explanation: 'The three VTP modes are server, client, and transparent. In server VTP mode, the switch can create, modify, and delete VLANs and send this information on to other switches that are in the same VTP domain. Switches in transparent VTP mode can do the same except that information is not transmitted to other switches.'
  },
  {
    id: 27,
    type: 'multiple',
    chooseCount: 3,
    question: 'Which three steps should be taken before moving a Cisco switch to a new VTP management domain? (Choose three.)',
    options: [
      'Configure the switch with the name of the new management domain.',
      'Reset the VTP counters to allow the switch to synchronize with the other switches in the domain.',
      'Configure the VTP server in the domain to recognize the BID of the new switch.',
      'Download the VTP database from the VTP server in the new domain.',
      'Select the correct VTP mode and version.',
      'Reboot the switch.'
    ],
    answer: [0, 4, 5],
    topic: 'Topic 3.3.1',
    explanation: 'When adding a new switch to a VTP domain, it is critical to configure the switch with a new domain name, the correct VTP mode, VTP version number, and password. A switch with a higher revision number can propagate invalid VLANs and erase valid VLANs thus preventing connectivity for multiple devices on the valid VLANs.'
  },
  {
    id: 28,
    type: 'single',
    question: 'A network administrator is preparing the implementation of Rapid PVST+ on a production network. How are the Rapid PVST+ link types determined on the switch interfaces?',
    options: [
      'Link types can only be configured on access ports configured with a single VLAN.',
      'Link types can only be determined if PortFast has been configured.',
      'Link types are determined automatically.',
      'Link types must be configured with specific port configuration commands.'
    ],
    answer: [2],
    topic: 'Topic 5.3.2',
    explanation: 'When Rapid PVST+ is being implemented, link types are automatically determined but can be specified manually. Link types can be either point-to-point, shared, or edge.'
  },
  {
    id: 29,
    type: 'multiple',
    chooseCount: 3,
    question: 'Refer to the exhibit. All the displayed switches are Cisco 2960 switches with the same default priority and operating at the same bandwidth. Which three ports will be STP designated ports? (Choose three.)',
    exhibit: q29Exhibit,
    exhibitCaption: 'CCNA 2 v7 Switching Routing and Wireless Essentials-Version-Final-Answers-29',
    options: [
      'fa0/9',
      'fa0/13',
      'fa0/10',
      'fa0/20',
      'fa0/21',
      'fa0/11'
    ],
    answer: [1, 2, 4],
    topic: 'Topic 5.2.6',
    explanation: 'Given that all the switches have the same default priority and are operating at the same bandwidth, the switch with the lowest MAC address will become the root bridge. This would be SW3 and all its ports would be designated ports. SW1 has a lower MAC address than SW2 has and therefore port fa0/10 will become the designated port on that link.'
  },
  {
    id: 30,
    type: 'single',
    question: 'How will a router handle static routing differently if Cisco Express Forwarding is disabled?',
    options: [
      'It will not perform recursive lookups.',
      'Ethernet multiaccess interfaces will require fully specified static routes to avoid routing inconsistencies.',
      'Static routes that use an exit interface will be unnecessary.',
      'Serial point-to-point interfaces will require fully specified static routes to avoid routing inconsistencies.'
    ],
    answer: [1],
    topic: 'Topic 15.2.5',
    explanation: 'In most platforms running IOS 12.0 or later, Cisco Express Forwarding is enabled by default. Cisco Express Forwarding eliminates the need for the recursive lookup. If Cisco Express Forwarding is disabled, multiaccess network interfaces require fully specified static routes in order to avoid inconsistencies in their routing tables. Point-to-point interfaces do not have this problem, because multiple end points are not present. With or without Cisco Express Forwarding enabled, using an exit interface when configuring a static route is a viable option.'
  },
  {
    id: 31,
    type: 'multiple',
    chooseCount: 2,
    question: 'Compared with dynamic routes, what are two advantages of using static routes on a router? (Choose two.)',
    options: [
      'They improve network security.',
      'They take less time to converge when the network topology changes.',
      'They improve the efficiency of discovering neighboring networks.',
      'They use fewer router resources.'
    ],
    answer: [0, 3],
    topic: 'Topic 14.5.1',
    explanation: 'Static routes are manually configured on a router. Static routes are not automatically updated and must be manually reconfigured if the network topology changes. Thus static routing improves network security because it does not make route updates among neighboring routers. Static routes also improve resource efficiency by using less bandwidth, and no CPU cycles are used to calculate and communicate routes.'
  },
  {
    id: 32,
    type: 'single',
    question: 'Refer to the exhibit. Which route was configured as a static route to a specific network using the next-hop address?',
    exhibit: q32Exhibit,
    options: [
      'S 10.17.2.0/24 [1/0] via 10.16.2.2',
      'S 0.0.0.0/0 [1/0] via 10.16.2.2',
      'S 10.17.2.0/24 is directly connected, Serial 0/0/0',
      'C 10.16.2.0/24 is directly connected, Serial0/0/0'
    ],
    answer: [0],
    topic: 'Topic 15.2.1',
    explanation: 'The C in a routing table indicates an interface that is up and has an IP address assigned. The S in a routing table signifies that a route was installed using the ip route command. Two of the routing table entries shown are static routes to a specific destination (the 10.17.2.0 network). The entry that has the S denoting a static route and [1/0] was configured using the next-hop address. The other entry (S 10.17.2.0/24 is directly connected, Serial 0/0/0) is a static route configured using the exit interface. The entry with the 0.0.0.0 route is a default static route which is used to send packets to any destination network that is not specifically listed in the routing table.'
  },
  {
    id: 33,
    type: 'single',
    question: 'What is the effect of entering the spanning-tree portfast configuration command on a switch?',
    options: [
      'It disables an unused port.',
      'It disables all trunk ports.',
      'It enables portfast on a specific switch interface.',
      'It checks the source L2 address in the Ethernet header against the sender L2 address in the ARP body.'
    ],
    answer: [2],
    topic: 'Topic 11.5.2',
    explanation: 'The spanning-tree portfast interface configuration command is used to enable PortFast on a specific switch port, which allows the interface to bypass the standard Spanning Tree Protocol (STP) listening and learning states to transition immediately from a blocking state to a forwarding state. This feature is specifically designed for ports connected to end devices to minimize the time they must wait for STP to converge, thereby preventing issues such as DHCP timeouts during the initial connection process.'
  },
  {
    id: 34,
    type: 'single',
    question: 'What is the IPv6 prefix that is used for link-local addresses?',
    options: [
      'FF01::/8',
      '2001::/3',
      'FC00::/7',
      'FE80::/10'
    ],
    answer: [3],
    topic: 'Topic 1.5.3',
    explanation: 'The IPv6 link-local prefix is FE80::/10 and is used to create a link-local IPv6 address on an interface.'
  },
  {
    id: 35,
    type: 'multiple',
    chooseCount: 2,
    question: 'Which two statements are characteristics of routed ports on a multilayer switch? (Choose two.)',
    options: [
      'In a switched network, they are mostly configured between switches at the core and distribution layers.',
      'The interface vlan command has to be entered to create a VLAN on routed ports.',
      'They support subinterfaces, like interfaces on the Cisco IOS routers.',
      'They are used for point-to-multipoint links.',
      'They are not associated with a particular VLAN.'
    ],
    answer: [0, 4],
    topic: 'Topic 4.3.1',
    explanation: 'Routed ports are physical ports that act similarly to a router interface. They are not associated with a particular VLAN, they do not support subinterfaces, and they are used for point-to-point links. In a switched network, they are mostly configured between switches at the core and distribution layers. To configure routed ports, the no switchport interface command has to be used on the appropriate ports.'
  },
  {
    id: 36,
    type: 'single',
    question: 'Successful inter-VLAN routing has been operating on a network with multiple VLANs across multiple switches for some time. When an inter-switch trunk link fails and Spanning Tree Protocol brings up a backup trunk link, it is reported that hosts on two VLANs can access some, but not all the network resources that could be accessed previously. Hosts on all other VLANS do not have this problem. What is the most likely cause of this problem?',
    options: [
      'The protected edge port function on the backup trunk interfaces has been disabled.',
      'The allowed VLANs on the backup link were not configured correctly.',
      'Dynamic Trunking Protocol on the link has failed.',
      'Inter-VLAN routing also failed when the trunk link failed.'
    ],
    answer: [1],
    topic: 'Topic 4.4.1',
    explanation: 'When a backup trunk link is activated by STP and only specific VLANs experience connectivity issues while others remain functional, the most likely cause is that the backup interface\'s allowed VLAN list was not configured to include all the necessary VLAN IDs. Because trunks only propagate traffic for VLANs explicitly permitted in their configuration, an incomplete allowed list on the backup link will block traffic for the missing VLANs once the primary link fails, even if inter-VLAN routing is otherwise operational.'
  },
  {
    id: 37,
    type: 'single',
    question: 'Which command will start the process to bundle two physical interfaces to create an EtherChannel group via LACP?',
    options: [
      'interface port-channel 2',
      'channel-group 1 mode desirable',
      'interface range GigabitEthernet 0/4 - 5',
      'channel-group 2 mode auto'
    ],
    answer: [2],
    topic: 'Topic 6.2.2',
    explanation: 'To specify the interfaces in an EtherChannel group, use the interface range interface global configuration command for the range of interfaces used. The interface range GigabitEthernet 0/4 – 5 command is the correct option because it specifies two interfaces for the EtherChannel group.'
  },
  {
    id: 38,
    type: 'single',
    question: 'What action takes place when a frame entering a switch has a multicast destination MAC address?',
    options: [
      'The switch will forward the frame out all ports except the incoming port.',
      'The switch forwards the frame out of the specified port.',
      'The switch adds a MAC address table entry mapping for the destination MAC address and the ingress port.',
      'The switch replaces the old entry and uses the more current port.'
    ],
    answer: [0],
    topic: 'Topic 2.1.3',
    explanation: 'If the destination MAC address is a broadcast or a multicast, the frame is also flooded out all ports except the incoming port.'
  },
  {
    id: 39,
    type: 'single',
    question: 'A junior technician was adding a route to a LAN router. A traceroute to a device on the new network revealed a wrong path and unreachable status. What should be done or checked?',
    options: [
      'Verify that there is not a default route in any of the edge router routing tables.',
      'Check the configuration on the floating static route and adjust the AD.',
      'Create a floating static route to that network.',
      'Check the configuration of the exit interface on the new static route.'
    ],
    answer: [3],
    topic: 'Topic 15.2.3',
    explanation: 'When a traceroute reveals a wrong path or unreachable status immediately after adding a static route, it typically indicates that the route was configured with an incorrect egress point; therefore, checking the exit interface is essential to ensure the router is forwarding packets toward the intended network segment rather than misdirecting them out a different physical or logical interface.'
  },
  {
    id: 40,
    type: 'multiple',
    chooseCount: 3,
    question: 'Select the three PAgP channel establishment modes. (Choose three.)',
    options: [
      'auto',
      'default',
      'passive',
      'desirable',
      'extended',
      'on'
    ],
    answer: [0, 3, 5],
    topic: 'Topic 6.1.6',
    explanation: 'Port Aggregation Protocol (PAgP) supports three channel establishment modes: on, which forces the interface to channel without exchanging PAgP packets; desirable, which places the interface in an active negotiating state to initiate negotiations with other interfaces; and auto, which puts the interface in a passive negotiating state where it responds to received PAgP packets but does not initiate negotiation.'
  },
  {
    id: 41,
    type: 'single',
    question: 'A static route has been configured on a router. However, the destination network no longer exists. What should an administrator do to remove the static route from the routing table?',
    options: [
      'Remove the route using the no ip route command.',
      'Change the administrative distance for that route.',
      'Change the routing metric for that route.',
      'Nothing. The static route will go away on its own.'
    ],
    answer: [0],
    topic: 'Topic 15.2',
    explanation: 'When the destination network specified in a static route does not exist anymore, the static route stays in the routing table until it is manually removed by using the no ip route command.'
  },
  {
    id: 42,
    type: 'single',
    question: 'Refer to the exhibit. What can be concluded about the configuration shown on R1?',
    exhibit: q42Exhibit,
    options: [
      'R1 is configured as a DHCPv4 relay agent.',
      'R1 is operating as a DHCPv4 server.',
      'R1 will broadcast DHCPv4 requests on behalf of local DHCPv4 clients.',
      'R1 will send a message to a local DHCPv4 client to contact a DHCPv4 server at 10.10.10.8.'
    ],
    answer: [0],
    topic: 'Topic 7.2.8',
    explanation: 'The presence of the ip helper-address 10.10.10.8 command on the GigabitEthernet0/0 interface indicates that R1 is acting as a DHCPv4 relay agent, which allows the router to intercept local broadcast DHCPv4 discovery messages and forward them as unicast packets to a DHCPv4 server located on a different subnet.'
  },
  {
    id: 43,
    type: 'matching',
    question: 'Match the step to each switch boot sequence description. (Not all options are used.)',
    items: [
      { id: 's1', text: 'step 1' },
      { id: 's2', text: 'step 2' },
      { id: 's3', text: 'step 3' },
      { id: 's4', text: 'step 4' },
      { id: 's5', text: 'step 5' },
      { id: 's6', text: 'step 6' }
    ],
    targets: [
      { id: 't1', prompt: 'perform low-level CPU initialization', correctItemId: 's3' },
      { id: 't2', prompt: 'enter global configuration mode', correctItemId: null },
      { id: 't3', prompt: 'execute POST', correctItemId: 's1' },
      { id: 't4', prompt: 'flash file system initialization', correctItemId: 's4' },
      { id: 't5', prompt: 'load the boot loader from ROM', correctItemId: 's2' },
      { id: 't6', prompt: 'load the IOS', correctItemId: 's5' },
      { id: 't7', prompt: 'transfer switch control to the IOS', correctItemId: 's6' }
    ],
    topic: 'Topic 1.1.1',
    explanation: 'The steps are:\n1. execute POST\n2. load the boot loader from ROM\n3. CPU register initializations\n4. flash file system initialization\n5. load the IOS\n6. transfer switch control to the IOS'
  },
  {
    id: 44,
    type: 'single',
    question: 'Refer to the exhibit. R1 has been configured as shown. However, PC1 is not able to receive an IPv4 address. What is the problem?',
    exhibit: q44Exhibit,
    options: [
      'The ip helper-address command was applied on the wrong interface.',
      'R1 is not configured as a DHCPv4 server.',
      'A DHCP server must be installed on the same LAN as the host that is receiving the IP address.',
      'The ip address dhcp command was not issued on the interface Gi0/1.'
    ],
    answer: [0],
    topic: 'Topic 7.2.8',
    explanation: 'The ip helper-address command has to be applied on interface Gi0/0. This command must be present on the interface of the LAN that contains the DHCPv4 client PC1 and must be directed to the correct DHCPv4 server.'
  },
  {
    id: 45,
    type: 'multiple',
    chooseCount: 2,
    question: 'What two default wireless router settings can affect network security? (Choose two.)',
    exhibit: q45Exhibit,
    options: [
      'The SSID is broadcast.',
      'MAC address filtering is enabled.',
      'WEP encryption is enabled.',
      'The wireless channel is automatically selected.',
      'A well-known administrator password is set.'
    ],
    answer: [0, 4],
    topic: 'Topic 13.1.3',
    explanation: 'Default settings on wireless routers often include broadcasting the SSID and using a well-known administrative password. Both of these pose a security risk to wireless networks. WEP encryption and MAC address filtering are not set by default. The automatic selection of the wireless channel poses no security risks.'
  },
  {
    id: 46,
    type: 'single',
    question: 'What is the common term given to SNMP log messages that are generated by network devices and sent to the SNMP server?',
    options: [
      'traps',
      'acknowledgments',
      'auditing',
      'warnings'
    ],
    answer: [0],
    topic: 'Topic 13.3.2',
    explanation: 'Network devices being monitored by the SNMP protocol can be configured to generate log messages that are sent to an SNMP server. The log messages, also called traps, contain all type of information from simple status reports to complex urgent conditions that require immediate attention.'
  },
  {
    id: 47,
    type: 'single',
    question: 'A network administrator is adding a new WLAN on a Cisco 3500 series WLC. Which tab should the administrator use to create a new VLAN interface to be used for the new WLAN?',
    options: [
      'WIRELESS',
      'MANAGEMENT',
      'CONTROLLER',
      'WLANs'
    ],
    answer: [2],
    topic: 'Topic 13.3.7',
    explanation: 'To create a new VLAN interface on a Cisco Wireless LAN Controller, the administrator must navigate to the CONTROLLER tab and select the Interfaces menu, as this is where software-based virtual interfaces are defined with specific VLAN IDs and IP addresses before they can be mapped to a WLAN profile.'
  },
  {
    id: 48,
    type: 'single',
    question: 'A network administrator is configuring a WLAN. Why would the administrator change the default DHCP IPv4 addresses on an AP?',
    options: [
      'to restrict access to the WLAN by authorized, authenticated users only',
      'to monitor the operation of the wireless network',
      'to reduce outsiders intercepting data or accessing the wireless network by using a well-known address range',
      'to reduce the risk of interference by external devices such as microwave ovens'
    ],
    answer: [2],
    topic: 'Topic 13.1.3',
    explanation: 'Changing default DHCP IPv4 addresses is a fundamental security best practice because default IP ranges and management addresses for wireless routers are well-known and easily found on the internet, meaning that using a non-default range makes it more difficult for unauthorized outsiders to identify the network\'s structure or gain access to the device\'s management interface.'
  },
  {
    id: 49,
    type: 'multiple',
    chooseCount: 2,
    question: 'Which two functions are performed by a WLC when using split media access control (MAC)? (Choose two.)',
    options: [
      'packet acknowledgments and retransmissions',
      'frame queuing and packet prioritization',
      'beacons and probe responses',
      'frame translation to other protocols',
      'association and re-association of roaming clients'
    ],
    answer: [3, 4],
    topic: 'Topic 12.4.3',
    explanation: 'Under the CAPWAP split MAC architecture, management and less time-sensitive tasks are shifted to the Wireless LAN Controller (WLC), which specifically performs association and re-association of roaming clients along with frame translation to other protocols, while the Access Point (AP) handles real-time MAC functions such as beacons, probe responses, and packet acknowledgments.'
  },
  {
    id: 50,
    type: 'single',
    question: 'On what switch ports should BPDU guard be enabled to enhance STP stability?',
    options: [
      'all PortFast-enabled ports',
      'only ports that are elected as designated ports',
      'only ports that attach to a neighboring switch',
      'all trunk ports that are not root ports'
    ],
    answer: [0],
    topic: 'Topic 11.5.3',
    explanation: 'End-user ports should connect only to end-user devices and not to other switches. To prevent a switch from being added to the network on an end-user port, BPDU guard will immediately put the port into the error disabled state if a BPDU is received on that port. However, if PortFast is not configured on an end-user port, BPDU guard is not activated on that port.'
  },
  {
    id: 51,
    type: 'single',
    question: 'Which network attack is mitigated by enabling BPDU guard?',
    options: [
      'rogue switches on a network',
      'CAM table overflow attacks',
      'MAC address spoofing',
      'rogue DHCP servers on a network'
    ],
    answer: [0],
    topic: 'Topic 10.5.9',
    explanation: 'There are several recommended STP stability mechanisms to help mitigate STP manipulation attacks:\nPortFast – used to immediately bring an interface configured as an access or trunk port to the forwarding state from a blocking state. Applied to all end-user ports.\nBPDU guard – immediately error-disables a port that receives a BPDU. Applied to all end-user ports. The receipt of BPDUs may be part of an unauthorized attempt to add a switch to the network.\nRoot guard – prevents a switch from becoming the root switch. Applied to all ports where the root switch should not be located.\nLoop guard – detects unidirectional links to prevent alternate or root ports from becoming designated ports. Applied to all ports that are or can become nondesignated.'
  },
  {
    id: 52,
    type: 'single',
    question: 'Why is DHCP snooping required when using the Dynamic ARP Inspection feature?',
    options: [
      'It relies on the settings of trusted and untrusted ports set by DHCP snooping.',
      'It uses the MAC address table to verify the default gateway IP address.',
      'It redirects ARP requests to the DHCP server for verification.',
      'It uses the MAC-address-to-IP-address binding database to validate an ARP packet.'
    ],
    answer: [3],
    topic: 'Topic 11.4.1',
    explanation: 'DAI relies on DHCP snooping. DHCP snooping listens to DHCP message exchanges and builds a bindings database of valid tuples (MAC address, IP address, VLAN interface). When DAI is enabled, the switch drops ARP packet if the sender MAC address and sender IP address do not match an entry in the DHCP snooping bindings database.'
  },
  {
    id: 53,
    type: 'single',
    question: 'Refer to the exhibit. Router R1 has an OSPF neighbor relationship with the ISP router over the 192.168.0.32 network. The 192.168.0.36 network link should serve as a backup when the OSPF link goes down. The floating static route command ip route 0.0.0.0 0.0.0.0 S0/0/1 100 was issued on R1 and now traffic is using the backup link even when the OSPF link is up and functioning. Which change should be made to the static route command so that traffic will only use the OSPF link when it is up?',
    exhibit: q53Exhibit,
    options: [
      'Add the next hop neighbor address of 192.168.0.36.',
      'Change the administrative distance to 120.',
      'Change the destination network to 192.168.0.34.',
      'Change the administrative distance to 1.'
    ],
    answer: [1],
    topic: 'Topic 15.4.1',
    explanation: 'The problem with the current floating static route is that the administrative distance is set too low. The administrative distance will need to be higher than that of OSPF, which is 110, so that the router will only use the OSPF link when it is up.'
  },
  {
    id: 54,
    type: 'single',
    question: 'Refer to the exhibit. What is the metric to forward a data packet with the IPv6 destination address 2001:DB8:ACAD:E:240:BFF:FED4:9DD2?',
    exhibit: q54Exhibit,
    options: [
      '90',
      '128',
      '2170112',
      '2681856',
      '2682112',
      '3193856'
    ],
    answer: [4],
    topic: 'Topic 14.4.3',
    explanation: 'The IPv6 destination address 2001:DB8:ACAD:E:240:BFF:FED4:9DD2 belongs to the network of 2001:DB8:ACAD:E::/64. In the routing table, the route to forward the packet has Serial 0/0/1 as an exit interface and 2682112 as the cost.'
  },
  {
    id: 55,
    type: 'multiple',
    chooseCount: 3,
    question: 'A network administrator is configuring a new Cisco switch for remote management access. Which three items must be configured on the switch for the task? (Choose three.)',
    options: [
      'IP address',
      'VTP domain',
      'vty lines',
      'default VLAN',
      'default gateway',
      'loopback address'
    ],
    answer: [0, 2, 4],
    topic: 'Topic 1.1.5',
    explanation: 'To enable the remote management access, the Cisco switch must be configured with an IP address and a default gateway. In addition, vty lines must configured to enable either Telnet or SSH connections. A loopback address, default VLAN, and VTP domain configurations are not necessary for the purpose of remote switch management.'
  },
  {
    id: 56,
    type: 'single',
    question: 'Refer to the exhibit. Which statement shown in the output allows router R1 to respond to stateless DHCPv6 requests?',
    exhibit: q56Exhibit,
    options: [
      'ipv6 nd other-config-flag',
      'prefix-delegation 2001:DB8:8::/48 00030001000E84244E70',
      'ipv6 dhcp server LAN1',
      'ipv6 unicast-routing',
      'dns-server 2001:DB8:8::8'
    ],
    answer: [0],
    topic: 'Topic 8.3.3',
    explanation: 'The interface command ipv6 nd other-config-flag allows RA messages to be sent on this interface, indicating that additional information is available from a stateless DHCPv6 server.'
  },
  {
    id: 57,
    type: 'multiple',
    chooseCount: 2,
    question: 'Refer to the exhibit. A Layer 3 switch routes for three VLANs and connects to a router for Internet connectivity. Which two configurations would be applied to the switch? (Choose two.)',
    exhibit: q57Exhibit,
    options: [
      '(config)# interface gigabitethernet1/1\n(config-if)# switchport mode trunk',
      '(config)# interface gigabitethernet 1/1\n(config-if)# no switchport\n(config-if)# ip address 192.168.1.2 255.255.255.252',
      '(config)# interface vlan 1\n(config-if)# ip address 192.168.1.2 255.255.255.0\n(config-if)# no shutdown',
      '(config)# ip routing',
      '(config)# interface fastethernet0/4\n(config-if)# switchport mode trunk'
    ],
    answer: [1, 3],
    topic: 'Topic 4.3.7',
    explanation: 'The no switchport command allows a switch port to be assigned an IP address. The port is a routed port at that point. The ip routing command enables routing for a switch. Use the interface vlan x command on the switch to configure routing for any VLAN that is attached to the switch, including the management VLAN.'
  },
  {
    id: 58,
    type: 'multiple',
    chooseCount: 2,
    question: 'A technician is troubleshooting a slow WLAN and decides to use the split-the-traffic approach. Which two parameters would have to be configured to do this? (Choose two.)',
    options: [
      'Configure the 5 GHz band for streaming multimedia and time sensitive traffic.',
      'Configure the security mode to WPA Personal TKIP/AES for one network and WPA2 Personal AES for the other network',
      'Configure the 2.4 GHz band for basic internet traffic that is not time sensitive.',
      'Configure the security mode to WPA Personal TKIP/AES for both networks.',
      'Configure a common SSID for both split networks.'
    ],
    answer: [0, 2],
    topic: 'Topic 13.4.3',
    explanation: 'The "split-the-traffic" approach optimizes wireless performance by using the 2.4 GHz and 5 GHz bands as two separate networks to manage data flow more effectively. In this configuration, the 5 GHz band is dedicated to high-bandwidth, time-sensitive traffic like streaming multimedia because it is less crowded and has more interference-free channels, while the 2.4 GHz band is used for basic, non-time-sensitive tasks such as web browsing and email.'
  },
  {
    id: 59,
    type: 'single',
    question: 'A company has just switched to a new ISP. The ISP has completed and checked the connection from its site to the company. However, employees at the company are not able to access the internet. What should be done or checked?',
    options: [
      'Verify that the static route to the server is present in the routing table.',
      'Check the configuration on the floating static route and adjust the AD.',
      'Ensure that the old default route has been removed from the company edge routers.',
      'Create a floating static route to that network.'
    ],
    answer: [2],
    topic: 'Topic 15.3',
    explanation: 'When switching to a new ISP, a new default static route (0.0.0.0/0) must be configured to point to the new provider\'s gateway; however, if the old default route remains in the routing table, the router may continue to misdirect internet-bound traffic toward the inactive link of the previous provider. Removing the obsolete route ensures that the router correctly uses the new path as the gateway of last resort for all traffic destined for the internet.'
  },
  {
    id: 60,
    type: 'single',
    question: 'Which information does a switch use to populate the MAC address table?',
    options: [
      'the destination MAC address and the incoming port',
      'the destination MAC address and the outgoing port',
      'the source and destination MAC addresses and the incoming port',
      'the source and destination MAC addresses and the outgoing port',
      'the source MAC address and the incoming port',
      'the source MAC address and the outgoing port'
    ],
    answer: [4],
    topic: 'Topic 2.1.3',
    explanation: 'To maintain the MAC address table, the switch uses the source MAC address of the incoming packets and the port that the packets enter. The destination address is used to select the outgoing port.'
  }
];
