import q61Exhibit from '../assets/exhibits/q61.png';
import q64Exhibit from '../assets/exhibits/q64.jpg';
import q66Exhibit from '../assets/exhibits/q66.jpg';
import q67Exhibit from '../assets/exhibits/q67.png';
import q74Exhibit from '../assets/exhibits/q74.jpg';
import q81Exhibit from '../assets/exhibits/q81.jpg';
import q86Exhibit from '../assets/exhibits/q86.png';
import q87Exhibit from '../assets/exhibits/q87.png';
import q91Exhibit from '../assets/exhibits/q91.png';
import q95Exhibit from '../assets/exhibits/q95.png';
import q96Exhibit from '../assets/exhibits/q96.png';
import q99Exhibit from '../assets/exhibits/q99.png';
import q100Exhibit from '../assets/exhibits/q100.jpg';
import q112Exhibit from '../assets/exhibits/q112.jpg';
import q115Exhibit from '../assets/exhibits/q115.jpg';
import q118Exhibit from '../assets/exhibits/q118.jpg';

export const questionsPart2 = [
  {
    id: 61,
    type: 'single',
    question: 'Refer to the exhibit. A network administrator is reviewing the configuration of switch S1. Which protocol has been implemented to group multiple physical ports into one logical link?',
    exhibit: q61Exhibit,
    options: [
      'PAgP',
      'DTP',
      'LACP',
      'STP'
    ],
    answer: [0],
    topic: 'Topic 6.1.6',
    explanation: 'The EtherChannel protocol PAgP provides the grouping of physical interfaces and utilizes the modes of auto and desirable. The EtherChannel protocol LACP provides the grouping of physical interfaces and utilizes the modes of passive and active. DTP and STP are not utilized to group multiple physical interfaces into a single logical link.'
  },
  {
    id: 62,
    type: 'single',
    question: 'Which type of static route is configured with a greater administrative distance to provide a backup route to a route learned from a dynamic routing protocol?',
    options: [
      'floating static route',
      'default static route',
      'summary static route',
      'standard static route'
    ],
    answer: [0],
    topic: 'Topic 15.4.1',
    explanation: 'There are four basic types of static routes. Floating static routes are backup routes that are placed into the routing table if a primary route is lost. A summary static route aggregates several routes into one, reducing the size of the routing table. Standard static routes are manually entered routes into the routing table. Default static routes create a gateway of last resort.'
  },
  {
    id: 63,
    type: 'single',
    question: 'What action takes place when a frame entering a switch has a unicast destination MAC address appearing in the MAC address table?',
    options: [
      'The switch updates the refresh timer for the entry.',
      'The switch forwards the frame out of the specified port.',
      'The switch purges the entire MAC address table.',
      'The switch replaces the old entry and uses the more current port.'
    ],
    answer: [1],
    topic: 'Topic 2.1.3',
    explanation: 'During the forwarding stage of switch operation, if the destination MAC address is a unicast address found in the MAC address table, the switch uses the existing entry to direct the frame exclusively out of the associated egress port rather than flooding it. In contrast, actions such as updating refresh timers or replacing entries occur during the learning stage when examining the source MAC address.'
  },
  {
    id: 64,
    type: 'single',
    question: 'The exhibit shows two PCs called PC A and PC B, two routes called R1 and R2, and two switches. PC A has the address 172.16.1.1/24 and is connected to a switch and into an interface on R1 that has the IP address 172.16.1.254. PC B has the address 172.16.2.1/24 and is connected to a switch that is connected to another interface on R1 with the IP address 172.16.2.254. The serial interface on R1 has the address 172.16.3.1 and is connected to the serial interface on R2 that has the address 172.16.3.2/24. R2 is connected to the internet cloud. Which command will create a static route on R2 in order to reach PC B?',
    exhibit: q64Exhibit,
    options: [
      'R2(config)# ip route 172.16.2.1 255.255.255.0 172.16.3.1',
      'R2(config)# ip route 172.16.2.0 255.255.255.0 172.16.2.254',
      'R2(config)# ip route 172.16.2.0 255.255.255.0 172.16.3.1',
      'R2(config)# ip route 172.16.3.0 255.255.255.0 172.16.2.254'
    ],
    answer: [2],
    topic: 'Topic 15.2.1',
    explanation: 'The correct syntax is:\nrouter(config)# ip route destination-network destination-mask {next-hop-ip-address | exit-interface}\nIf the local exit interface instead of the next-hop IP address is used then the route will be displayed as a directly connected route instead of a static route in the routing table. Because the network to be reached is 172.16.2.0 and the next-hop IP address is 172.16.3.1, the command is R2(config)# ip route 172.16.2.0 255.255.255.0 172.16.3.1'
  },
  {
    id: 65,
    type: 'single',
    question: 'What protocol or technology allows data to transmit over redundant switch links?',
    options: [
      'EtherChannel',
      'DTP',
      'STP',
      'VTP'
    ],
    answer: [0],
    topic: 'Topic 6.1.1',
    explanation: 'EtherChannel is a link aggregation technology that groups multiple physical Ethernet links into a single logical link, allowing data to transmit over redundant paths simultaneously without being blocked by the Spanning Tree Protocol (STP). While STP prevents loops by disabling redundant paths, EtherChannel allows those physical links to remain active and functional by making them appear as a single connection to the network.'
  },
  {
    id: 66,
    type: 'multiple',
    chooseCount: 3,
    question: 'Refer to the exhibit. Which three hosts will receive ARP requests from host A, assuming that port Fa0/4 on both switches is configured to carry traffic for multiple VLANs? (Choose three.)',
    exhibit: q66Exhibit,
    options: [
      'host B',
      'host C',
      'host D',
      'host E',
      'host F',
      'host G'
    ],
    answer: [1, 2, 4],
    topic: 'Topic 3.1.1',
    explanation: 'ARP requests are sent out as broadcasts. That means the ARP request is sent only throughout a specific VLAN. VLAN 1 hosts will only hear ARP requests from hosts on VLAN 1. VLAN 2 hosts will only hear ARP requests from hosts on VLAN 2.'
  },
  {
    id: 67,
    type: 'single',
    question: 'Refer to the exhibit. The network administrator configures both switches as displayed. However, host C is unable to ping host D and host E is unable to ping host F. What action should the administrator take to enable this communication?',
    exhibit: q67Exhibit,
    options: [
      'Associate hosts A and B with VLAN 10 instead of VLAN 1.',
      'Configure either trunk port in the dynamic desirable mode.',
      'Include a router in the topology.',
      'Remove the native VLAN from the trunk.',
      'Add the switchport nonegotiate command to the configuration of SW2.'
    ],
    answer: [1],
    topic: 'Topic 3.5.3',
    explanation: 'If one trunk port is in auto DTP negotiation mode, a trunk will be formed if the adjacent switch port is placed in trunk or dynamic desirable mode.'
  },
  {
    id: 68,
    type: 'single',
    question: 'What is the effect of entering the shutdown configuration command on a switch?',
    options: [
      'It enables BPDU guard on a specific port.',
      'It disables an unused port.',
      'It enables portfast on a specific switch interface.',
      'It disables DTP on a non-trunking interface.'
    ],
    answer: [1],
    topic: 'Topic 11.1.1',
    explanation: 'The shutdown interface configuration command is used to administratively disable a switch port, which prevents any traffic from being sent or received through that interface. Issuing this command on all unused ports is a fundamental security best practice to protect a network from unauthorized access by ensuring those physical entry points remain inactive until needed.'
  },
  {
    id: 69,
    type: 'single',
    question: 'What would be the primary reason an attacker would launch a MAC address overflow attack?',
    options: [
      'so that the switch stops forwarding traffic',
      'so that legitimate hosts cannot obtain a MAC address',
      'so that the attacker can see frames that are destined for other hosts',
      'so that the attacker can execute arbitrary code on the switch'
    ],
    answer: [2],
    topic: 'Topic 10.4.2',
    explanation: 'A MAC address overflow attack (or MAC flooding) aims to fill the switch\'s MAC address table with fake entries, forcing the switch to treat all subsequent incoming frames as unknown unicast traffic. When this happens, the switch floods those frames out of all ports on the VLAN, which allows the attacker to use packet sniffing software to capture and view data intended for other devices.'
  },
  {
    id: 70,
    type: 'single',
    question: 'During the AAA process, when will authorization be implemented?',
    options: [
      'Immediately after successful authentication against an AAA data source',
      'Immediately after AAA accounting and auditing receives detailed reports',
      'Immediately after an AAA client sends authentication information to a centralized server',
      'Immediately after the determination of which resources a user can access'
    ],
    answer: [0],
    topic: 'Topic 10.2.4',
    explanation: 'AAA authorization is implemented immediately after the user is authenticated against a specific AAA data source.'
  },
  {
    id: 71,
    type: 'single',
    question: 'A company security policy requires that all MAC addressing be dynamically learned and added to both the MAC address table and the running configuration on each switch. Which port security configuration will accomplish this?',
    options: [
      'auto secure MAC addresses',
      'dynamic secure MAC addresses',
      'static secure MAC addresses',
      'sticky secure MAC addresses'
    ],
    answer: [3],
    topic: 'Topic 11.1.4',
    explanation: 'With sticky secure MAC addressing, the MAC addresses can be either dynamically learned or manually configured and then stored in the address table and added to the running configuration file. In contrast, dynamic secure MAC addressing provides for dynamically learned MAC addressing that is stored only in the address table.'
  },
  {
    id: 72,
    type: 'multiple',
    chooseCount: 3,
    question: 'Which three Wi-Fi standards operate in the 2.4GHz range of frequencies? (Choose three.)',
    options: [
      '802.11a',
      '802.11b',
      '802.11g',
      '802.11n',
      '802.11ac'
    ],
    answer: [1, 2, 3],
    topic: 'Topic 12.1.4',
    explanation: '802.11b and 802.11g operate in the 2.4GHz range, and 802.11n can operate in either the 2.4GHz or the 5GHz range. 802.11a and 802.11ac operate only in the 5GHz range of frequencies.'
  },
  {
    id: 73,
    type: 'multiple',
    chooseCount: 2,
    question: 'To obtain an overview of the spanning tree status of a switched network, a network engineer issues the show spanning-tree command on a switch. Which two items of information will this command display? (Choose two.)',
    options: [
      'The root bridge BID.',
      'The role of the ports in all VLANs.',
      'The status of native VLAN ports.',
      'The number of broadcasts received on each root port.',
      'The IP address of the management VLAN interface.'
    ],
    answer: [0, 1],
    topic: 'Topic 5.2',
    explanation: 'The show spanning-tree command will display the status of STP for all VLANs that are defined on a switch and other information including the root bridge BID. It does not show the number of broadcast packets received on the ports. The IP address of the management VLAN interface is not related to STP and is displayed by the show running-configuration command.'
  },
  {
    id: 74,
    type: 'single',
    question: 'Refer to the exhibit. Which trunk link will not forward any traffic after the root bridge election process is complete?',
    exhibit: q74Exhibit,
    options: [
      'Trunk1',
      'Trunk2',
      'Trunk3',
      'Trunk4'
    ],
    answer: [1],
    topic: 'Topic 5.2',
    explanation: 'S4 has the lowest bridge ID, thus S4 is the root bridge. Because the path cost S1-S2-S4 is lower than the path cost S1-S3-S4, path S1-S2-S4 is the preferred path for S1 to reach S4. Thus, STP will set the S1 port Fa0/1 to a blocking state, and the trunk link Trunk2 will not forward any traffic.'
  },
  {
    id: 75,
    type: 'single',
    question: 'Which method of IPv6 prefix assignment relies on the prefix contained in RA messages?',
    options: [
      'EUI-64',
      'SLAAC',
      'static',
      'stateful DHCPv6'
    ],
    answer: [1],
    topic: 'Topic 8.2.1',
    explanation: 'Stateless Address Autoconfiguration (SLAAC) relies on information received in router advertisement (RA) messages in order to automatically create an IPv6 address. The RA messages contain information such as the network prefix and prefix length, which the host combines with an interface ID in order to make a unique IPv6 unicast address.'
  },
  {
    id: 76,
    type: 'multiple',
    chooseCount: 2,
    question: 'Which two protocols are used to provide server-based AAA authentication? (Choose two.)',
    options: [
      '802.1x',
      'SSH',
      'SNMP',
      'TACACS+',
      'RADIUS'
    ],
    answer: [3, 4],
    topic: 'Topic 10.2.3',
    explanation: 'Server-based AAA authentication uses an external TACACS or RADIUS authentication server to maintain a username and password database. When a client establishes a connection with an AAA enabled device, the device authenticates the client by querying the authentication servers.'
  },
  {
    id: 77,
    type: 'single',
    question: 'A network administrator is configuring a WLAN. Why would the administrator disable the broadcast feature for the SSID?',
    options: [
      'to eliminate outsiders scanning for available SSIDs in the area',
      'to reduce the risk of interference by external devices such as microwave ovens',
      'to reduce the risk of unauthorized APs being added to the network',
      'to provide privacy and integrity to wireless traffic by using encryption'
    ],
    answer: [0],
    topic: 'Topic 12.7.2',
    explanation: 'Disabling the SSID broadcast feature, also known as SSID cloaking, prevents an Access Point (AP) from including the network name in its periodic beacon frames. While this does not provide strong security against professional attackers, it effectively hides the network from casual outsiders or unauthorized users scanning for available wireless networks, as they must manually configure the SSID on their devices to attempt a connection.'
  },
  {
    id: 78,
    type: 'single',
    question: 'Which mitigation technique would prevent rogue servers from providing false IP configuration parameters to clients?',
    options: [
      'implementing port security',
      'turning on DHCP snooping',
      'disabling CDP on edge ports',
      'implementing port-security on edge ports'
    ],
    answer: [1],
    topic: 'Topic 11.3.2',
    explanation: 'Like Dynamic ARP Inspection (DAI), IP Source Guard (IPSG) needs to determine the validity of MAC-address-to-IP-address bindings. To do this IPSG uses the bindings database built by DHCP snooping.'
  },
  {
    id: 79,
    type: 'single',
    question: 'A network administrator configures the port security feature on a switch. The security policy specifies that each access port should allow up to two MAC addresses. When the maximum number of MAC addresses is reached, a frame with the unknown source MAC address is dropped and a notification is sent to the syslog server. Which security violation mode should be configured for each access port?',
    options: [
      'shutdown',
      'restrict',
      'warning',
      'protect'
    ],
    answer: [1],
    topic: 'Topic 11.1.6',
    explanation: 'In port security implementation, an interface can be configured for one of three violation modes:\nProtect – a port security violation causes the interface to drop packets with unknown source addresses and no notification is sent that a security violation has occurred.\nRestrict – a port security violation causes the interface to drop packets with unknown source addresses and to send a notification that a security violation has occurred.\nShutdown – a port security violation causes the interface to immediately become error-disabled and turns off the port LED. No notification is sent that a security violation has occurred.'
  },
  {
    id: 80,
    type: 'single',
    question: 'What protocol or technology defines a group of routers, one of them defined as active and another one as standby?',
    options: [
      'EtherChannel',
      'VTP',
      'HSRP',
      'DTP'
    ],
    answer: [2],
    topic: 'Topic 9.2.1',
    explanation: 'Hot Standby Router Protocol (HSRP) is a Cisco-proprietary First Hop Redundancy Protocol (FHRP) designed to provide default gateway redundancy. It operates by grouping multiple physical routers into a single virtual router where one device is elected as active to forward packets, while another is designated as standby to monitor the group and take over forwarding responsibilities if the active device fails.'
  },
  {
    id: 81,
    type: 'single',
    question: 'Refer to the exhibit. After attempting to enter the configuration that is shown in router RTA, an administrator receives an error and users on VLAN 20 report that they are unable to reach users on VLAN 30. What is causing the problem?',
    exhibit: q81Exhibit,
    options: [
      'There is no address on Fa0/0 to use as a default gateway.',
      'RTA is using the same subnet for VLAN 20 and VLAN 30.',
      'Dot1q does not support subinterfaces.',
      'The no shutdown command should have been issued on Fa0/0.20 and Fa0/0.30.'
    ],
    answer: [1],
    topic: 'Topic 4.2.4',
    explanation: 'The IP 192.168.3.49/27 and 192.168.3.62/27 belong to the same subnet of 192.168.3.32/27. Valid host IPv4 addresses include 192.168.3.33 to 192.168.3.62.'
  },
  {
    id: 82,
    type: 'multiple',
    chooseCount: 3,
    question: 'Which three pairs of trunking modes will establish a functional trunk link between two Cisco switches? (Choose three.)',
    options: [
      'dynamic auto - dynamic auto',
      'access - trunk',
      'dynamic desirable - trunk',
      'access - dynamic auto',
      'dynamic desirable - dynamic desirable',
      'dynamic desirable - dynamic auto'
    ],
    answer: [2, 4, 5],
    topic: 'Topic 3.5.3',
    explanation: 'Dynamic Trunking Protocol (DTP) manages trunk negotiation between Cisco switch ports on a point-to-point basis. Dynamic desirable is an active mode that initiates negotiation and will successfully establish a functional trunk when the neighbor is configured in trunk, dynamic desirable, or dynamic auto modes. In contrast, if both ends are in dynamic auto, they both wait passively for the other to initiate negotiation, resulting in a non-trunking access link instead.'
  },
  {
    id: 83,
    type: 'single',
    question: 'A technician is configuring a router for a small company with multiple WLANs and doesn’t need the complexity of a dynamic routing protocol. What should be done or checked?',
    options: [
      'Verify that there is not a default route in any of the edge router routing tables.',
      'Create static routes to all internal networks and a default route to the internet.',
      'Create extra static routes to the same location with an AD of 1.',
      'Check the statistics on the default route for oversaturation.'
    ],
    answer: [1],
    topic: 'Topic 14.4.5',
    explanation: 'In smaller networks where the complexity of a dynamic routing protocol is not required, static routes are used to manually define paths to internal network segments. Additionally, a default static route (0.0.0.0/0) is configured to serve as the "gateway of last resort," directing all traffic destined for the internet toward the service provider\'s next-hop router.'
  },
  {
    id: 84,
    type: 'single',
    question: 'A company is deploying a wireless network in the distribution facility in a Boston suburb. The warehouse is quite large and it requires multiple access points to be used. Because some of the company devices still operate at 2.4GHz, the network administrator decides to deploy the 802.11g standard. Which channel assignments on the multiple access points will make sure that the wireless channels are not overlapping?',
    options: [
      'channels 1, 5, and 9',
      'channels 1, 6, and 11',
      'channels 1, 7, and 13',
      'channels 2, 6, and 10'
    ],
    answer: [1],
    topic: 'Topic 12.5.2',
    explanation: 'In the North America domain, 11 channels are allowed for 2.4GHz wireless networking. Among these 11 channels, the combination of channels 1, 6, and 11 are the only non-overlapping channel combination.'
  },
  {
    id: 85,
    type: 'single',
    question: 'A network administrator of a small advertising company is configuring WLAN security by using the WPA2 PSK method. Which credential do office users need in order to connect their laptops to the WLAN?',
    options: [
      'the company username and password through Active Directory service',
      'a key that matches the key on the AP',
      'a user passphrase',
      'a username and password configured on the AP'
    ],
    answer: [1],
    topic: 'Topic 12.7.5',
    explanation: 'When a WLAN is configured with WPA2 PSK, wireless users must know the pre-shared key to associate and authenticate with the AP.'
  },
  {
    id: 86,
    type: 'single',
    question: 'Refer to the exhibit. What are the possible port roles for ports A, B, C, and D in this RSTP-enabled network?',
    exhibit: q86Exhibit,
    options: [
      'alternate, designated, root, root',
      'designated, alternate, root, root',
      'alternate, root, designated, root',
      'designated, root, alternate, root'
    ],
    answer: [0],
    topic: 'Topic 5.2.1',
    explanation: 'Because S1 is the root bridge, B is a designated port, and C and D root ports. RSTP supports a new port type, alternate port in discarding state, that can be port A in this scenario.'
  },
  {
    id: 87,
    type: 'single',
    question: 'Refer to the exhibit. Which static route would an IT technician enter to create a backup route to the 172.16.1.0 network that is only used if the primary RIP learned route fails?',
    exhibit: q87Exhibit,
    options: [
      'ip route 172.16.1.0 255.255.255.0 s0/0/0',
      'ip route 172.16.1.0 255.255.255.0 s0/0/0 121',
      'ip route 172.16.1.0 255.255.255.0 s0/0/0 111',
      'ip route 172.16.1.0 255.255.255.0 s0/0/0 91'
    ],
    answer: [1],
    topic: 'Topic 15.4.1',
    explanation: 'A backup static route is called a floating static route. A floating static route has an administrative distance greater than the administrative distance of another static route or dynamic route (RIP has an AD of 120, so 121 is greater).'
  },
  {
    id: 88,
    type: 'single',
    question: 'What mitigation plan is best for thwarting a DoS attack that is creating a MAC address table overflow?',
    options: [
      'Disable DTP.',
      'Disable STP.',
      'Enable port security.',
      'Place unused ports in an unused VLAN.'
    ],
    answer: [2],
    topic: 'Topic 11.1.2',
    explanation: 'A MAC address (CAM) table overflow attack, buffer overflow, and MAC address spoofing can all be mitigated by configuring port security. A network administrator would typically not want to disable STP because it prevents Layer 2 loops. DTP is disabled to prevent VLAN hopping. Placing unused ports in an unused VLAN prevents unauthorized wired connectivity.'
  },
  {
    id: 89,
    type: 'single',
    question: 'A network engineer is troubleshooting a newly deployed wireless network that is using the latest 802.11 standards. When users access high bandwidth services such as streaming video, the wireless network performance is poor. To improve performance the network engineer decides to configure a 5 Ghz frequency band SSID and train users to use that SSID for streaming media services. Why might this solution improve the wireless network performance for that type of service?',
    options: [
      'Requiring the users to switch to the 5 GHz band for streaming media is inconvenient and will result in fewer users accessing these services.',
      'The 5 GHz band has more channels and is less crowded than the 2.4 GHz band, which makes it more suited to streaming multimedia.',
      'The 5 GHz band has a greater range and is therefore likely to be interference-free.',
      'The only users that can switch to the 5 GHz band will be those with the latest wireless NICs, which will reduce usage.'
    ],
    answer: [1],
    topic: 'Topic 13.4.3',
    explanation: 'Wireless range is determined by the access point antenna and output power, not the frequency band that is used. In this scenario it is stated that all users have wireless NICs that comply with the latest standard, and so all can access the 5 GHz band. Although some users may find it inconvenient to switch to the 5 Ghz band to access streaming services, it is the greater number of channels, not just fewer users, that will improve network performance.'
  },
  {
    id: 90,
    type: 'single',
    question: 'Which DHCPv4 message will a client send to accept an IPv4 address that is offered by a DHCP server?',
    options: [
      'broadcast DHCPACK',
      'broadcast DHCPREQUEST',
      'unicast DHCPACK',
      'unicast DHCPREQUEST'
    ],
    answer: [1],
    topic: 'Topic 7.1.3',
    explanation: 'When a DHCP client receives DHCPOFFER messages, it will send a broadcast DHCPREQUEST message for two purposes. First, it indicates to the offering DHCP server that it would like to accept the offer and bind the IP address. Second, it notifies any other responding DHCP servers that their offers are declined.'
  },
  {
    id: 91,
    type: 'single',
    question: 'Refer to the exhibit. Which destination MAC address is used when frames are sent from the workstation to the default gateway?',
    exhibit: q91Exhibit,
    options: [
      'MAC address of the virtual router',
      'MAC address of the standby router',
      'MAC addresses of both the forwarding and standby routers',
      'MAC address of the forwarding router'
    ],
    answer: [0],
    topic: 'Topic 9.1.2',
    explanation: 'The IP address of the virtual router acts as the default gateway for all the workstations. Therefore, the MAC address that is returned by the Address Resolution Protocol to the workstation will be the MAC address of the virtual router.'
  },
  {
    id: 92,
    type: 'single',
    question: 'After a host has generated an IPv6 address by using the DHCPv6 or SLAAC process, how does the host verify that the address is unique and therefore usable?',
    options: [
      'The host sends an ICMPv6 echo request message to the DHCPv6 or SLAAC-learned address and if no reply is returned, the address is considered unique.',
      'The host sends an ICMPv6 neighbor solicitation message to the DHCP or SLAAC-learned address and if no neighbor advertisement is returned, the address is considered unique.',
      'The host checks the local neighbor cache for the learned address and if the address is not cached, it is considered unique.',
      'The host sends an ARP broadcast to the local link and if no hosts send a reply, the address is considered unique.'
    ],
    answer: [1],
    topic: 'Topic 8.2.6',
    explanation: 'Before a host can actually configure and use an IPv6 address learned through SLAAC or DHCP, the host must verify that no other host is already using that address. To verify that the address is indeed unique, the host sends an ICMPv6 neighbor solicitation to the address. If no neighbor advertisement is returned, the host considers the address to be unique and configures it on the interface.'
  },
  {
    id: 93,
    type: 'matching',
    matchingStyle: 'connect',
    question: 'Match the purpose with its DHCP message type. (Not all options are used.)',
    items: [
      { id: 'req', letter: 'A', color: '#bbf7d0', textColor: '#14532d', text: 'DHCPREQUEST' },
      { id: 'nak', letter: 'B', color: '#fce7f3', textColor: '#831843', text: 'DHCPNAK' },
      { id: 'off', letter: 'C', color: '#e4eed8', textColor: '#365314', text: 'DHCPOFFER' },
      { id: 'disc', letter: 'D', color: '#ddd6fe', textColor: '#4c1d95', text: 'DHCPDISCOVER' },
      { id: 'ack', letter: 'E', color: '#fed7aa', textColor: '#7c2d12', text: 'DHCPACK' }
    ],
    targets: [
      { id: 't1', prompt: 'A message that is used to locate any available DHCP server on a network', correctItemId: 'req' },
      { id: 't2', prompt: 'A message is used by a server to finalize a successful lease with a client', correctItemId: 'ack' },
      { id: 't3', prompt: 'A message that is used to acknowledge that the lease is successful', correctItemId: 'nak' },
      { id: 't4', prompt: 'A message that is used to identify the explicit server and lease offer to accept', correctItemId: 'disc' },
      { id: 't5', prompt: 'A message that is used to suggest a lease to a client', correctItemId: 'off' }
    ],
    topic: 'Topic 7.1.3',
    explanation: 'Per the source PDF answer key:\n• A (DHCPREQUEST) → A message that is used to locate any available DHCP server on a network\n• B (DHCPNAK) → A message that is used to acknowledge that the lease is successful\n• C (DHCPOFFER) → A message that is used to suggest a lease to a client\n• D (DHCPDISCOVER) → A message that is used to identify the explicit server and lease offer to accept\n• E (DHCPACK) → A message is used by a server to finalize a successful lease with a client'
  },
  {
    id: 94,
    type: 'single',
    question: 'Which protocol adds security to remote connections?',
    options: [
      'FTP',
      'HTTP',
      'NetBEUI',
      'POP',
      'SSH'
    ],
    answer: [4],
    topic: 'Topic 1.3.2',
    explanation: 'SSH allows a technician to securely connect to a remote network device for monitoring and troubleshooting. HTTP establishes web page requests. FTP manages file transfer. NetBEUI is not routed on the Internet. POP downloads email messages from email servers.'
  },
  {
    id: 95,
    type: 'single',
    question: 'Refer to the exhibit. A network administrator is verifying the configuration of inter-VLAN routing. Users complain that PC2 cannot communicate with PC1. Based on the output, what is the possible cause of the problem?',
    exhibit: q95Exhibit,
    options: [
      'Gi0/0 is not configured as a trunk port.',
      'The command interface GigabitEthernet0/0.5 was entered incorrectly.',
      'There is no IP address configured on the interface Gi0/0.',
      'The no shutdown command is not entered on subinterfaces.',
      'The encapsulation dot1Q 5 command contains the wrong VLAN.'
    ],
    answer: [4],
    topic: 'Topic 4.4.6',
    explanation: 'In router-on-a-stick, the subinterface configuration should match the VLAN number in the encapsulation command, in this case, the command encapsulation dot1Q 10 should be used for VLAN 10. Since subinterfaces are used, there is no need to configure IP on the physical interface Gi0/0. The trunk mode is configured on the switch port that connects to the router. The subinterfaces are turned on when they are added.'
  },
  {
    id: 96,
    type: 'single',
    question: 'Refer to the exhibit. A network administrator is configuring inter-VLAN routing on a network. For now, only one VLAN is being used, but more will be added soon. What is the missing parameter that is shown as the highlighted question mark in the graphic?',
    exhibit: q96Exhibit,
    options: [
      'It identifies the subinterface.',
      'It identifies the VLAN number.',
      'It identifies the native VLAN number.',
      'It identifies the type of encapsulation that is used.',
      'It identifies the number of hosts that are allowed on the interface.'
    ],
    answer: [1],
    topic: 'Topic 4.2.4',
    explanation: 'The completed command would be encapsulation dot1q 7. The encapsulation dot1q part of the command enables trunking and identifies the type of trunking to use. The 7 identifies the VLAN number.'
  },
  {
    id: 97,
    type: 'matching',
    question: 'Match each DHCP message type with its description. (Not all options are used.)',
    items: [
      { id: 'ack', text: 'DHCPACK' },
      { id: 'req', text: 'DHCPREQUEST' },
      { id: 'nack', text: 'DHCPNACK' },
      { id: 'disc', text: 'DHCPDISCOVER' },
      { id: 'off', text: 'DHCPOFFER' }
    ],
    targets: [
      { id: 't1', prompt: 'a client initiating a message to find a DHCP server', correctItemId: 'disc' },
      { id: 't2', prompt: 'a DHCP server responding to the initial request by a client', correctItemId: 'off' },
      { id: 't3', prompt: 'the client accepting the IP address provided by the DHCP server', correctItemId: 'req' },
      { id: 't4', prompt: 'the DHCP server confirming that the address lease has been accepted', correctItemId: 'ack' }
    ],
    topic: 'Topic 7.1.3',
    explanation: 'Place the options in the following order:\n- a client initiating a message to find a DHCP server - DHCPDISCOVER\n- a DHCP server responding to the initial request by a client - DHCPOFFER\n- the client accepting the IP address provided by the DHCP server - DHCPREQUEST\n- the DHCP server confirming that the lease has been accepted - DHCPACK'
  },
  {
    id: 98,
    type: 'single',
    question: 'What network attack seeks to create a DoS for clients by preventing them from being able to obtain a DHCP lease?',
    options: [
      'IP address spoofing',
      'DHCP starvation',
      'CAM table attack',
      'DHCP spoofing'
    ],
    answer: [1],
    topic: 'Topic 10.5.5',
    explanation: 'DHCP starvation attacks are launched by an attacker with the intent to create a DoS for DHCP clients. To accomplish this goal, the attacker uses a tool that sends many DHCPDISCOVER messages in order to lease the entire pool of available IP addresses, thus denying them to legitimate hosts.'
  },
  {
    id: 99,
    type: 'single',
    question: 'Refer to the exhibit. If the IP addresses of the default gateway router and the DNS server are correct, what is the configuration problem?',
    exhibit: q99Exhibit,
    options: [
      'The DNS server and the default gateway router should be in the same subnet.',
      'The IP address of the default gateway router is not contained in the excluded address list.',
      'The default-router and dns-server commands need to be configured with subnet masks.',
      'The IP address of the DNS server is not contained in the excluded address list.'
    ],
    answer: [1],
    topic: 'Topic 7.2.2',
    explanation: 'In this configuration, the excluded address list should include the address that is assigned to the default gateway router. So the command should be ip dhcp excluded-address 192.168.10.1 192.168.10.9.'
  },
  {
    id: 100,
    type: 'multiple',
    chooseCount: 2,
    question: 'Refer to the exhibit. A network administrator has added a new subnet to the network and needs hosts on that subnet to receive IPv4 addresses from the DHCPv4 server. What two commands will allow hosts on the new subnet to receive addresses from the DHCP4 server? (Choose two.)',
    exhibit: q100Exhibit,
    options: [
      'R1(config-if)# ip helper-address 10.2.0.250',
      'R1(config)# interface G0/1',
      'R1(config)# interface G0/0',
      'R2(config-if)# ip helper-address 10.2.0.250',
      'R2(config)# interface G0/0',
      'R1(config-if)# ip helper-address 10.1.0.254'
    ],
    answer: [0, 2],
    topic: 'Topic 7.2.8',
    explanation: 'You need the router interface that is connected to the new subnet and the dhcp server address. The ip helper-address command is used to configure a router to be a DHCPv4 relay. The command should be placed on the interface facing the DHCPv4 clients. When the command is applied on the router interface, the interface will receive DHCPv4 broadcast messages and forward them as unicast to the IP address of the DHCPv4 server.'
  },
  {
    id: 101,
    type: 'single',
    question: 'What protocol or technology uses source IP to destination IP as a load-balancing mechanism?',
    options: [
      'VTP',
      'EtherChannel',
      'DTP',
      'STP'
    ],
    answer: [1],
    topic: 'Topic 6.1.3',
    explanation: 'EtherChannel is a link aggregation technology that bundles multiple physical links into a single logical link to increase bandwidth and provide redundancy. One of its key advantages is the ability to perform load balancing across the bundled physical links, which can be implemented using mechanisms such as source IP to destination IP or source MAC to destination MAC, depending on the hardware platform.'
  },
  {
    id: 102,
    type: 'single',
    question: 'What protocol should be disabled to help mitigate VLAN attacks?',
    options: [
      'CDP',
      'ARP',
      'STP',
      'DTP'
    ],
    answer: [3],
    topic: 'Topic 11.2.2',
    explanation: 'Dynamic Trunking Protocol (DTP) should be disabled to mitigate VLAN hopping attacks because a threat actor can spoof DTP signaling to trick a switch port into establishing an unauthorized trunk link. Once a trunk is established, the attacker can access all VLANs on the switch. Mitigation involves disabling DTP negotiations on both access ports (by setting them to static access mode) and trunk ports (using the switchport nonegotiate command) to ensure that trunking is only enabled manually.'
  },
  {
    id: 103,
    type: 'single',
    question: 'What protocol or technology requires switches to be in server mode or client mode?',
    options: [
      'EtherChannel',
      'STP',
      'VTP',
      'DTP'
    ],
    answer: [2],
    topic: 'Topic 3.3.1',
    explanation: 'VLAN Trunking Protocol (VTP) is a Cisco-proprietary protocol used to synchronize and manage the VLAN database across multiple switches in a network. It requires switches to be configured in specific modes to operate: Server mode (the default) allows administrators to create, modify, or delete VLANs, while Client mode prevents local changes and instead requires the switch to receive and store VLAN information from a VTP server.'
  },
  {
    id: 104,
    type: 'multiple',
    chooseCount: 2,
    question: 'What are two reasons a network administrator would segment a network with a Layer 2 switch? (Choose two.)',
    options: [
      'to create fewer collision domains',
      'to enhance user bandwidth',
      'to create more broadcast domains',
      'to eliminate virtual circuits',
      'to isolate traffic between segments',
      'to isolate ARP request messages from the rest of the network'
    ],
    answer: [1, 4],
    topic: 'Topic 2.2.3',
    explanation: 'A switch has the ability of creating temporary point-to-point connections between the directly-attached transmitting and receiving network devices. The two devices have full-bandwidth full-duplex connectivity during the transmission.'
  },
  {
    id: 105,
    type: 'single',
    question: 'What command will enable a router to begin sending messages that allow it to configure a link-local address without using an IPv6 DHCP server?',
    options: [
      'a static route',
      'the ipv6 route ::/0 command',
      'the ipv6 unicast-routing command',
      'the ip routing command'
    ],
    answer: [2],
    topic: 'Topic 8.2.2',
    explanation: 'To enable IPv6 on a router you must use the ipv6 unicast-routing global configuration command or use the ipv6 enable interface configuration command. This is equivalent to entering ip routing to enable IPv4 routing on a router when it has been turned off. Keep in mind that IPv4 is enabled on a router by default. IPv6 is not enabled by default.'
  },
  {
    id: 106,
    type: 'single',
    question: 'A network administrator is using the router-on-a-stick model to configure a switch and a router for inter-VLAN routing. What configuration should be made on the switch port that connects to the router?',
    options: [
      'Configure it as a trunk port and allow only untagged traffic.',
      'Configure the port as an access port and a member of VLAN1.',
      'Configure the port as an 802.1q trunk port.',
      'Configure the port as a trunk port and assign it to VLAN1.'
    ],
    answer: [2],
    topic: 'Topic 4.1.3',
    explanation: 'The port on the switch that connects to the router interface should be configured as a trunk port. Once it becomes a trunk port, it does not belong to any particular VLAN and will forward traffic from various VLANs.'
  },
  {
    id: 107,
    type: 'multiple',
    chooseCount: 3,
    question: 'What are three techniques for mitigating VLAN attacks? (Choose three.)',
    options: [
      'Use private VLANs.',
      'Enable BPDU guard.',
      'Enable trunking manually.',
      'Enable Source Guard.',
      'Disable DTP.',
      'Set the native VLAN to an unused VLAN.'
    ],
    answer: [2, 4, 5],
    topic: 'Topic 11.2.2',
    explanation: 'Mitigating a VLAN attack can be done by disabling Dynamic Trunking Protocol (DTP), manually setting ports to trunking mode, and by setting the native VLAN of trunk links to VLANs not in use.'
  },
  {
    id: 108,
    type: 'matching',
    question: 'Match the DHCP message types to the order of the DHCPv4 process. (Not all options are used.)',
    items: [
      { id: 's1', text: 'Step 1' },
      { id: 's2', text: 'Step 2' },
      { id: 's3', text: 'Step 3' },
      { id: 's4', text: 'Step 4' }
    ],
    targets: [
      { id: 't1', prompt: 'DHCPACK', correctItemId: 's4' },
      { id: 't2', prompt: 'DHCPREQUEST', correctItemId: 's3' },
      { id: 't3', prompt: 'DHCPDISCOVER', correctItemId: 's1' },
      { id: 't4', prompt: 'DHCPREPLY', correctItemId: null },
      { id: 't5', prompt: 'DHCPINFORMATION-REQUEST', correctItemId: null },
      { id: 't6', prompt: 'DHCPOFFER', correctItemId: 's2' }
    ],
    topic: 'Topic 7.1.3',
    explanation: 'The broadcast DHCPDISCOVER message finds DHCPv4 servers on the network (Step 1). When the DHCPv4 server receives a DHCPDISCOVER message, it reserves an available IPv4 address to lease to the client and sends the unicast DHCPOFFER message to the requesting client (Step 2). When the client receives the DHCPOFFER from the server, it sends back a DHCPREQUEST (Step 3). On receiving the DHCPREQUEST message the server replies with a unicast DHCPACK message (Step 4). DHCPREPLY and DHCPINFORMATION-REQUEST are DHCPv6 messages.'
  },
  {
    id: 109,
    type: 'single',
    question: 'In which situation would a technician use the show interfaces switch command?',
    options: [
      'to determine if remote access is enabled',
      'when packets are being dropped from a particular directly attached host',
      'when an end device can reach local devices, but not remote devices',
      'to determine the MAC address of a directly attached network device on a particular interface'
    ],
    answer: [1],
    topic: 'Topic 1.2.6',
    explanation: 'The show interfaces command is useful to detect media errors, to see if packets are being sent and received, and to determine if any runts, giants, CRCs, interface resets, or other errors have occurred. Problems with reachability to a remote network would likely be caused by a misconfigured default gateway or other routing issue, not a switch issue. The show mac address-table command shows the MAC address of a directly attached device.'
  },
  {
    id: 110,
    type: 'single',
    question: 'What is a drawback of the local database method of securing device access that can be solved by using AAA with centralized servers?',
    options: [
      'There is no ability to provide accountability.',
      'User accounts must be configured locally on each device, which is an unscalable authentication solution.',
      'It is very susceptible to brute-force attacks because there is no username.',
      'The passwords can only be stored in plain text in the running configuration.'
    ],
    answer: [1],
    topic: 'Topic 10.2.1',
    explanation: 'The local database method of securing device access utilizes usernames and passwords that are configured locally on the router. This allows administrators to keep track of who logged in to the device and when. The passwords can also be encrypted in the configuration. However, the account information must be configured on each device where that account should have access, making this solution very difficult to scale.'
  },
  {
    id: 111,
    type: 'single',
    question: 'What action does a DHCPv4 client take if it receives more than one DHCPOFFER from multiple DHCP servers?',
    options: [
      'It sends a DHCPREQUEST that identifies which lease offer the client is accepting.',
      'It sends a DHCPNAK and begins the DHCP process over again.',
      'It discards both offers and sends a new DHCPDISCOVER.',
      'It accepts both DHCPOFFER messages and sends a DHCPACK.'
    ],
    answer: [0],
    topic: 'Topic 7.1.3',
    explanation: 'If there are multiple DHCP servers in a network, it is possible for a client to receive more than one DHCPOFFER. In this scenario, the client will only send one DHCPREQUEST, which includes the server from which the client is accepting the offer.'
  },
  {
    id: 112,
    type: 'multiple',
    chooseCount: 3,
    question: 'Refer to the exhibit. The network administrator is configuring the port security feature on switch SWC. The administrator issued the command show port-security interface fa 0/2 to verify the configuration. What can be concluded from the output that is shown? (Choose three.)',
    exhibit: q112Exhibit,
    exhibitCaption: 'Switching, Routing, and Wireless Essentials ( Version 7.00) - SRWE Final Exam',
    options: [
      'Three security violations have been detected on this interface.',
      'This port is currently up.',
      'The port is configured as a trunk link.',
      'Security violations will cause this port to shut down immediately.',
      'There is no device currently connected to this port.',
      'The switch port mode for this interface is access mode.'
    ],
    answer: [1, 3, 5],
    topic: 'Topic 11.1.3',
    explanation: 'Because the security violation count is at 0, no violation has occurred. The system shows that 3 MAC addresses are allowed on port fa0/2, but only one has been configured and no sticky MAC addresses have been learned. The port is up because of the port status of secure-up. The violation mode is what happens when an unauthorized device is attached to the port. A port must be in access mode in order to activate and use port security.'
  },
  {
    id: 113,
    type: 'single',
    question: 'What method of wireless authentication is dependent on a RADIUS authentication server?',
    options: [
      'WEP',
      'WPA Personal',
      'WPA2 Personal',
      'WPA2 Enterprise'
    ],
    answer: [3],
    topic: 'Topic 12.7.7',
    explanation: 'WPA2 Enterprise relies on an external RADIUS server to authenticate clients when they attempt to connect. WEP and WPA/WPA2 Personal both use a pre-shared key that the clients must know in order to authenticate.'
  },
  {
    id: 114,
    type: 'single',
    question: 'A network administrator has found a user sending a double-tagged 802.1Q frame to a switch. What is the best solution to prevent this type of attack?',
    options: [
      'The native VLAN number used on any trunk should be one of the active data VLANs.',
      'The VLANs for user access ports should be different VLANs than any native VLANs used on trunk ports.',
      'Trunk ports should be configured with port security.',
      'Trunk ports should use the default VLAN as the native VLAN number.'
    ],
    answer: [1],
    topic: 'Topic 10.5.3',
    explanation: 'A double-tagging attack is unidirectional and specifically requires the attacker to be connected to a port residing in the same VLAN as the native VLAN of the trunk port. When this condition is met, the first switch strips the outer tag (the native VLAN) and forwards the frame untagged, leaving the hidden inner tag to be processed by the second switch. The best solution is to ensure that user access ports are assigned to VLANs that are distinct from the native VLANs used on trunk links, effectively breaking the prerequisite for the attack.'
  },
  {
    id: 115,
    type: 'multiple',
    chooseCount: 2,
    question: 'Refer to the exhibit. Which two conclusions can be drawn from the output? (Choose two.)',
    exhibit: q115Exhibit,
    options: [
      'The EtherChannel is down.',
      'The port channel ID is 2.',
      'The port channel is a Layer 3 channel.',
      'The bundle is fully operational.',
      'The load-balancing method used is source port to destination port.'
    ],
    answer: [0, 1],
    topic: 'Topic 6.3.1',
    explanation: 'According to the Flags provided in the output, the letter "D" indicates that the channel and its member ports (Fa0/1 and Fa0/2) are down. The port channel is identified as Po2, which signifies that the port channel ID is 2. Additionally, the letter "S" indicates this is a Layer 2 EtherChannel, not Layer 3.'
  },
  {
    id: 116,
    type: 'matching',
    question: 'Match the step number to the sequence of stages that occur during the HSRP failover process. (Not all options are used.)',
    items: [
      { id: 's1', text: 'Step 1' },
      { id: 's2', text: 'Step 2' },
      { id: 's3', text: 'Step 3' }
    ],
    targets: [
      { id: 't1', prompt: 'The standby router assumes the role of the forwarding router using both the IP and MAC addresses of the virtual router.', correctItemId: 's3' },
      { id: 't2', prompt: 'The standby router stops seeing hello messages from the forwarding router.', correctItemId: 's2' },
      { id: 't3', prompt: 'The forwarding router fails.', correctItemId: 's1' },
      { id: 't4', prompt: 'The host initiates an ARP request for the MAC address of the new forwarding router.', correctItemId: null }
    ],
    topic: 'Topic 9.1.3',
    explanation: 'Hot Standby Router Protocol (HSRP) is a Cisco-proprietary protocol that is designed to allow for transparent failover of a first-hop IPv4 device:\nStep 1: The forwarding router fails.\nStep 2: The standby router stops seeing hello messages from the forwarding router.\nStep 3: The standby router assumes the role of the forwarding router using both the IP and MAC addresses of the virtual router.'
  },
  {
    id: 117,
    type: 'single',
    question: 'On a Cisco 3504 WLC Summary page ( Advanced > Summary ), which tab allows a network administrator to configure a particular WLAN with a WPA2 policy?',
    options: [
      'WLANs',
      'SECURITY',
      'WIRELESS',
      'MANAGEMENT'
    ],
    answer: [0],
    topic: 'Topic 13.2.6',
    explanation: 'The WLANs tab in the Cisco 3504 WLC advanced Summary page allows a user to access the configuration of WLANs including security, QoS, and policy-mapping.'
  },
  {
    id: 118,
    type: 'single',
    question: 'Refer to the exhibit. A network engineer is configuring IPv6 routing on the network. Which command issued on router HQ will configure a default route to the Internet to forward packets to an IPv6 destination network that is not listed in the routing table?',
    exhibit: q118Exhibit,
    options: [
      'ipv6 route ::/0 serial 0/0/0',
      'ip route 0.0.0.0 0.0.0.0 serial 0/1/1',
      'ipv6 route ::1/0 serial 0/1/1',
      'ipv6 route ::/0 serial 0/1/1'
    ],
    answer: [3],
    topic: 'Topic 15.3.1',
    explanation: 'An IPv6 default static route uses the prefix ::/0, where the /0 prefix length indicates that no bits need to match the destination IP address for the route to be used. On router HQ, the Serial 0/1/1 interface is the exit point connected directly to the Internet; therefore, specifying this interface in the command ensures all traffic without a more specific match is forwarded toward the ISP.'
  },
  {
    id: 119,
    type: 'single',
    question: 'Users are complaining of sporadic access to the internet every afternoon. What should be done or checked?',
    options: [
      'Create static routes to all internal networks and a default route to the internet.',
      'Verify that there is not a default route in any of the edge router routing tables.',
      'Create a floating static route to that network.',
      'Check the statistics on the default route for oversaturation.'
    ],
    answer: [3],
    topic: 'Topic 16.2.1',
    explanation: 'Sporadic internet access occurring at specific times (such as every afternoon) often indicates that a network link has become oversaturated due to high traffic volume. When there are changes in network status or links become congested, administrators must use troubleshooting tools to check for oversaturation, which causes intermittent connectivity rather than a complete routing failure.'
  },
  {
    id: 120,
    type: 'single',
    question: 'What action takes place when the source MAC address of a frame entering a switch appears in the MAC address table associated with a different port?',
    options: [
      'The switch purges the entire MAC address table.',
      'The switch replaces the old entry and uses the more current port.',
      'The switch updates the refresh timer for the entry.',
      'The switch forwards the frame out of the specified port.'
    ],
    answer: [1],
    topic: 'Topic 2.1.3',
    explanation: 'During the learning process, if a switch receives a frame and discovers that the source MAC address already exists in its MAC address table but is associated with a different port, it treats this as a location change for that device. The switch then replaces the old entry with the more current port number and updates the refresh timer to maintain accurate forwarding information.'
  }
];
