import q124Exhibit from '../assets/exhibits/q124.jpg';
import q127Exhibit from '../assets/exhibits/q127.png';
import q130Exhibit from '../assets/exhibits/q130.png';
import q141Exhibit from '../assets/exhibits/q141.png';
import q146Exhibit from '../assets/exhibits/q146.jpg';

export const questionsPart3 = [
  {
    id: 121,
    type: 'single',
    question: 'A network administrator is configuring a WLAN. Why would the administrator use a WLAN controller?',
    options: [
      'to centralize management of multiple WLANs',
      'to provide privacy and integrity to wireless traffic by using encryption',
      'to facilitate group configuration and management of multiple WLANs through a WLC',
      'to provide prioritized service for time-sensitive applications'
    ],
    answer: [2],
    topic: 'Topic 12.4.2',
    explanation: 'A WLAN Controller (WLC) is used to centrally manage and automatically configure multiple Lightweight Access Points (LAPs) and WLANs using the CAPWAP protocol. While autonomous APs require time-consuming manual configuration for each device, a WLC facilitates group configuration, allowing an administrator to manage many APs simultaneously as a single system, which is essential for scalability in large network environments.'
  },
  {
    id: 122,
    type: 'multiple',
    chooseCount: 3,
    question: 'A new Layer 3 switch is connected to a router and is being configured for interVLAN routing. What are three of the five steps required for the configuration? (Choose three.)',
    options: [
      'adjusting the route metric',
      'creating SVI interfaces',
      'enabling IP routing',
      'assigning ports to VLANs',
      'deleting the default VLAN',
      'assigning the ports to the native VLAN',
      'modifying the default VLAN'
    ],
    answer: [1, 2, 3],
    cases: [
      {
        label: 'Case 7 (NEW)',
        options: [
          'adjusting the route metric',
          'creating SVI interfaces',
          'enabling IP routing',
          'assigning ports to VLANs',
          'deleting the default VLAN',
          'assigning the ports to the native VLAN',
          'modifying the default VLAN'
        ],
        answer: [1, 2, 3]
      },
      {
        label: 'Case 1',
        options: [
          'installing a static route',
          'assigning the ports to the native VLAN',
          'entering "no switchport" on the port connected to the router',
          'modifying the default VLAN',
          'assigning ports to VLANs',
          'enabling IP routing',
          'adjusting the route metric'
        ],
        answer: [2, 4, 5]
      },
      {
        label: 'Case 2',
        options: [
          'establishing adjacencies',
          'adjusting the route metric',
          'assigning ports to VLANs',
          'implementing a routing protocol',
          'creating SVI interfaces',
          'installing a static route',
          'creating VLANs'
        ],
        answer: [2, 4, 6]
      },
      {
        label: 'Case 3',
        options: [
          'assigning ports to VLANs',
          'assigning the ports to the native VLAN',
          'modifying the default VLAN',
          'deleting the default VLAN',
          'enabling IP routing',
          'installing a static route',
          'entering "no switchport" on the port connected to the router'
        ],
        answer: [0, 4, 6]
      },
      {
        label: 'Case 4',
        options: [
          'installing a static route',
          'enabling IP routing',
          'modifying the default VLAN',
          'implementing a routing protocol',
          'assigning ports to VLANs',
          'assigning the ports to the native VLAN',
          'creating SVI interfaces'
        ],
        answer: [1, 4, 6]
      },
      {
        label: 'Case 5',
        options: [
          'assigning ports to VLANs',
          'assigning the ports to the native VLAN',
          'enabling IP routing',
          'modifying the default VLAN',
          'installing a static route',
          'implementing a routing protocol',
          'creating SVI interfaces'
        ],
        answer: [0, 2, 6]
      },
      {
        label: 'Case 6',
        options: [
          'establishing adjacencies',
          'enabling IP routing',
          'assigning the ports to the native VLAN',
          'adjusting the route metric',
          'modifying the default VLAN',
          'entering "no switchport" on the port connected to the router',
          'assigning ports to VLANs'
        ],
        answer: [1, 5, 6]
      }
    ],
    topic: 'Topic 4.3.3',
    explanation: 'Steps to configure Layer 3 switch to route with a router:\nStep 1. Configure the routed port (entering "no switchport" on the port connected to the router).\nStep 2. Enable routing (enabling IP routing).\nStep 3. Configure routing (creating VLANs, assigning ports to VLANs, creating SVI interfaces).\nStep 4. Verify routing.\nStep 5. Verify connectivity.'
  },
  {
    id: 123,
    type: 'multiple',
    chooseCount: 3,
    question: 'Which three statements accurately describe duplex and speed settings on Cisco 2960 switches? (Choose three.)',
    options: [
      'An autonegotiation failure can result in connectivity issues.',
      'When the speed is set to 1000 Mb/s, the switch ports will operate in full-duplex mode.',
      'The duplex and speed settings of each switch port can be manually configured.',
      'Enabling autonegotiation on a hub will prevent mismatched port speeds when connecting the hub to the switch.',
      'By default, the speed is set to 100 Mb/s and the duplex mode is set to autonegotiation.',
      'By default, the autonegotiation feature is disabled.'
    ],
    answer: [0, 1, 2],
    topic: 'Topic 1.2.2',
    explanation: 'Cisco 2960 switches allow administrators to manually configure speed and duplex settings for each port using the speed and duplex interface commands. While ports default to autonegotiation, a failure in this process leads to mismatched settings, which can cause significant connectivity issues. Additionally, when a port speed is set to 1000 Mb/s (Gigabit Ethernet), the switch port is restricted to operating only in full-duplex mode.'
  },
  {
    id: 124,
    type: 'single',
    question: 'Refer to the exhibit. A network administrator configures R1 for inter-VLAN routing between VLAN 10 and VLAN 20. However, the devices in VLAN 10 and VLAN 20 cannot communicate. Based on the configuration in the exhibit, what is a possible cause for the problem?',
    exhibit: q124Exhibit,
    options: [
      'The port Gi0/0 should be configured as trunk port.',
      'The encapsulation is misconfigured on a subinterface.',
      'A no shutdown command should be added in each subinterface configuration.',
      'The command interface gigabitEthernet 0/0.1 is wrong.'
    ],
    answer: [1],
    topic: 'Topic 4.2.4',
    explanation: 'In a router-on-a-stick configuration, each subinterface must be assigned to the correct VLAN using the encapsulation dot1q vlan-id command. The exhibit shows two errors: first, "dot10" is an incorrect protocol name (it should be dot1q), and second, the second subinterface is assigned to VLAN 2 (encapsulation dot10 2) instead of the intended VLAN 20 associated with the 192.168.20.0/24 subnet.'
  },
  {
    id: 125,
    type: 'single',
    question: 'A network administrator uses the spanning-tree portfast bpduguard default global configuration command to enable BPDU guard on a switch. However, BPDU guard is not activated on all access ports. What is the cause of the issue?',
    options: [
      'BPDU guard needs to be activated in the interface configuration command mode.',
      'Access ports configured with root guard cannot be configured with BPDU guard.',
      'Access ports belong to different VLANs.',
      'PortFast is not configured on all access ports.'
    ],
    answer: [3],
    topic: 'Topic 11.5.3',
    explanation: 'BPDU guard can be enabled globally on all PortFast-enabled ports by using the spanning-tree portfast bpduguard default global configuration command. If PortFast is not configured, then BPDU guard is not activated.'
  },
  {
    id: 126,
    type: 'multiple',
    chooseCount: 2,
    question: 'Which two types of spanning tree protocols can cause suboptimal traffic flows because they assume only one spanning-tree instance for the entire bridged network? (Choose two.)',
    options: [
      'MSTP',
      'RSTP',
      'Rapid PVST+',
      'PVST+',
      'STP'
    ],
    answer: [1, 4],
    topic: 'Topic 5.3.1',
    explanation: 'STP and RSTP assume only one IEEE 802.1D spanning-tree instance for the entire bridged network irrespective of the number of VLANs. This can result in suboptimal traffic flow issues. PVST+ provides a separate spanning-tree instance for each VLAN configured. Rapid PVST+ provides a separate instance of 802.1w per VLAN, and MSTP maps multiple VLANs that have the same traffic flow requirements into the same spanning-tree instance.'
  },
  {
    id: 127,
    type: 'single',
    question: 'Refer to the exhibit. A network administrator is configuring the router R1 for IPv6 address assignment. Based on the partial configuration, which IPv6 global unicast address assignment scheme does the administrator intend to implement?',
    exhibit: q127Exhibit,
    options: [
      'stateful',
      'stateless',
      'manual configuration',
      'SLAAC'
    ],
    answer: [0],
    topic: 'Topic 8.3.5',
    explanation: 'The command ipv6 nd managed-config-flag is used to set the M (Managed Address Configuration) flag to 1 in ICMPv6 Router Advertisement (RA) messages. Setting this flag informs hosts that they must contact a stateful DHCPv6 server to acquire their IPv6 global unicast address and all other network configuration information, rather than using SLAAC.'
  },
  {
    id: 128,
    type: 'single',
    question: 'A WLAN engineer deploys a WLC and five wireless APs using the CAPWAP protocol with the DTLS feature to secure the control plane of the network devices. While testing the wireless network, the WLAN engineer notices that data traffic is being exchanged between the WLC and the APs in plain-text and is not being encrypted. What is the most likely reason for this?',
    options: [
      'DTLS only provides data security through authentication and does not provide encryption for data moving between a wireless LAN controller (WLC) and an access point (AP).',
      'Although DTLS is enabled by default to secure the CAPWAP control channel, it is disabled by default for the data channel.',
      'DTLS is a protocol that only provides security between the access point (AP) and the wireless client.',
      'Data encryption requires a DTLS license to be installed on each access point (AP) prior to being enabled on the wireless LAN controller (WLC).'
    ],
    answer: [1],
    topic: 'Topic 12.4.4',
    explanation: 'DTLS is a protocol which provides security between the AP and the WLC. It allows them to communicate using encryption and prevents eavesdropping or tampering. DTLS is enabled by default to secure the CAPWAP control channel but is disabled by default for the data channel.'
  },
  {
    id: 129,
    type: 'multiple',
    chooseCount: 2,
    question: 'A new switch is to be added to an existing network in a remote office. The network administrator does not want the technicians in the remote office to be able to add new VLANs to the switch, but the switch should receive VLAN updates from the VTP domain. Which two steps must be performed to configure VTP on the new switch to meet these conditions? (Choose two.)',
    options: [
      'Configure an IP address on the new switch.',
      'Configure the new switch as a VTP client.',
      'Configure the existing VTP domain name on the new switch.',
      'Configure all ports of both switches to access mode.',
      'Enable VTP pruning.'
    ],
    answer: [1, 2],
    topic: 'Topic 3.3.1',
    explanation: 'Before the switch is put in the correct VTP domain and in client mode, the switch must be connected to any other switch in the VTP domain through a trunk in order to receive/transmit VTP information.'
  },
  {
    id: 130,
    type: 'single',
    question: 'Refer to the exhibit. Consider that the main power has just been restored. PC3 issues a broadcast IPv4 DHCP request. To which port will SW1 forward this request?',
    exhibit: q130Exhibit,
    options: [
      'to Fa0/1, Fa0/2, and Fa0/3 only',
      'to Fa0/1, Fa0/2, Fa0/3, and Fa0/4',
      'to Fa0/1 only',
      'to Fa0/1, Fa0/2, and Fa0/4 only',
      'to Fa0/1 and Fa0/2 only'
    ],
    answer: [0],
    topic: 'Topic 2.1.3',
    explanation: 'When a switch receives a broadcast frame, such as a DHCP Discover request, it follows a specific forwarding rule: it floods the frame out of all available ports in the same VLAN except for the port where the frame entered the switch (the ingress port). In this star topology, PC3 sends the request through port Fa0/4; therefore, SW1 will forward that broadcast to all other active ports, which are Fa0/1 (the DHCP Server), Fa0/2 (PC1), and Fa0/3 (PC2).'
  },
  {
    id: 131,
    type: 'single',
    question: 'What action takes place when the source MAC address of a frame entering a switch is not in the MAC address table?',
    options: [
      'The switch forwards the frame out of the specified port.',
      'The switch will forward the frame out all ports except the incoming port.',
      'The switch adds the MAC address and incoming port number to the table.',
      'The switch adds a MAC address table entry mapping for the destination MAC address and the ingress port.'
    ],
    answer: [2],
    cases: [
      {
        label: 'Case 1',
        options: [
          'The switch forwards the frame out of the specified port.',
          'The switch will forward the frame out all ports except the incoming port.',
          'The switch adds the MAC address and incoming port number to the table.',
          'The switch adds a MAC address table entry mapping for the destination MAC address and the ingress port.'
        ],
        answer: [2]
      },
      {
        label: 'Case 2',
        options: [
          'The switch adds a MAC address table entry for the destination MAC address and the egress port.',
          'The switch adds the MAC address and incoming port number to the table.',
          'The switch replaces the old entry and uses the more current port.',
          'The switch updates the refresh timer for the entry.'
        ],
        answer: [1]
      }
    ],
    topic: 'Topic 2.1.3',
    explanation: 'Every frame that enters a switch is checked for new information during the learning process. If the switch examines the source MAC address and finds it does not exist in the MAC address table, it adds that MAC address along with the incoming (ingress) port number to the table.'
  },
  {
    id: 132,
    type: 'single',
    question: 'Employees are unable to connect to servers on one of the internal networks. What should be done or checked?',
    options: [
      'Use the "show ip interface brief" command to see if an interface is down.',
      'Verify that there is not a default route in any of the edge router routing tables.',
      'Create static routes to all internal networks and a default route to the internet.',
      'Check the statistics on the default route for oversaturation.'
    ],
    answer: [0],
    topic: 'Topic 1.5.2',
    explanation: 'When connectivity to a specific internal network is lost, the network administrator must determine if the physical or logical path is active. The show ip interface brief command is a fundamental troubleshooting tool that provides a quick summary of the status and protocol for all interfaces, allowing the technician to immediately see if an interface has failed or been administratively shut down.'
  },
  {
    id: 133,
    type: 'single',
    question: 'What is the effect of entering the ip dhcp snooping configuration command on a switch?',
    options: [
      'It enables DHCP snooping globally on a switch.',
      'It enables PortFast globally on a switch.',
      'It disables DTP negotiations on trunking ports.',
      'It manually enables a trunk link.'
    ],
    answer: [0],
    topic: 'Topic 11.3.3',
    explanation: 'The ip dhcp snooping global configuration command is used to activate the DHCP snooping security feature on the switch. It is the essential first step that must be performed before an administrator can configure trusted interfaces or enable the feature for specific VLANs to mitigate DHCP spoofing and starvation attacks.'
  },
  {
    id: 134,
    type: 'single',
    question: 'An administrator notices that large numbers of packets are being dropped on one of the branch routers. What should be done or checked?',
    options: [
      'Create static routes to all internal networks and a default route to the internet.',
      'Create extra static routes to the same location with an AD of 1.',
      'Check the statistics on the default route for oversaturation.',
      'Check the routing table for a missing static route.'
    ],
    answer: [3],
    topic: 'Topic 16.2.1',
    explanation: 'Checking the routing table for a missing static route (or checking link statistics for oversaturation depending on topology) helps identify why packets destined for a specific network are being dropped at the branch router.'
  },
  {
    id: 135,
    type: 'multiple',
    chooseCount: 2,
    question: 'What are two switch characteristics that could help alleviate network congestion? (Choose two.)',
    options: [
      'fast internal switching',
      'large frame buffers',
      'store-and-forward switching',
      'low port density',
      'frame check sequence (FCS) check'
    ],
    answer: [0, 1],
    topic: 'Topic 2.2.3',
    explanation: 'Fast internal switching utilizes high-speed internal buses or shared memory to provide high performance during data processing. Large frame buffers provide the capacity to temporarily store more received frames, which prevents them from being dropped during traffic bursts or when forwarding data from a high-speed ingress port to a slower egress port.'
  },
  {
    id: 136,
    type: 'single',
    question: 'What is a result of connecting two or more switches together?',
    options: [
      'The number of broadcast domains is increased.',
      'The size of the broadcast domain is increased.',
      'The number of collision domains is reduced.',
      'The size of the collision domain is increased.'
    ],
    answer: [1],
    topic: 'Topic 2.2.2',
    explanation: 'When two or more switches are connected together, the size of the broadcast domain is increased and so is the number of collision domains. The number of broadcast domains is increased only when routers are added.'
  },
  {
    id: 137,
    type: 'single',
    question: 'Which command is entered in interface configuration mode to associate a switch access port with VLAN 20?',
    options: [
      'switchport access vlan 20',
      'vlan 20',
      'switchport mode trunk',
      'interface vlan 20'
    ],
    answer: [0],
    topic: 'Topic 3.2.4',
    explanation: 'To assign an access port to a specific VLAN, enter interface configuration mode and issue the switchport access vlan <vlan-id> command. Note: Question #137 is omitted in the original ITExamAnswers numbering (which jumps from 136 to 138) and is included here to complete all 1–174 questions.'
  },
  {
    id: 138,
    type: 'single',
    question: 'Branch users were able to access a site in the morning but have had no connectivity with the site since lunch time. What should be done or checked?',
    options: [
      'Verify that the static route to the server is present in the routing table.',
      'Use the "show ip interface brief" command to see if an interface is down.',
      'Check the configuration on the floating static route and adjust the AD.',
      'Create a floating static route to that network.'
    ],
    answer: [0],
    topic: 'Topic 16.2.3',
    explanation: 'When connectivity to a remote site is suddenly lost, the administrator should verify that the path still exists in the router\'s database. A static route is only installed and maintained in the routing table as long as the associated exit interface is active; if the physical or logical link fails, the router automatically removes the route. Using the show ip route command helps confirm if the route has disappeared due to an interface failure or a topology change.'
  },
  {
    id: 139,
    type: 'single',
    question: 'What is the effect of entering the switchport port-security configuration command on a switch?',
    options: [
      'It dynamically learns the L2 address and copies it to the running configuration.',
      'It enables port security on an interface.',
      'It enables port security globally on the switch.',
      'It restricts the number of discovery messages, per second, to be received on the interface.'
    ],
    answer: [1],
    topic: 'Topic 11.1.3',
    explanation: 'The switchport port-security command is an interface configuration command used to activate the port security feature on a specific switch port. Once entered, the switch will begin to secure the port by limiting the number of allowed MAC addresses (defaulting to one) and applying a violation mode (defaulting to shutdown) if an unauthorized device is detected.'
  },
  {
    id: 140,
    type: 'single',
    question: 'A network administrator is configuring a WLAN. Why would the administrator use multiple lightweight APs?',
    options: [
      'to centralize management of multiple WLANs',
      'to monitor the operation of the wireless network',
      'to provide prioritized service for time-sensitive applications',
      'to facilitate group configuration and management of multiple WLANs through a WLC'
    ],
    answer: [3],
    topic: 'Topic 13.2.2',
    explanation: 'Lightweight APs (LAPs) are controller-based devices that require no initial configuration and communicate with a WLAN Controller (WLC) using protocols like CAPWAP or LWAPP. The primary benefit of using multiple LAPs is that they allow a network administrator to centrally manage and automatically configure a large number of access points as a single system through the WLC. This architecture facilitates efficient group configuration and management of multiple WLANs.'
  },
  {
    id: 141,
    type: 'single',
    question: 'Refer to the exhibit. PC-A and PC-B are both in VLAN 60. PC-A is unable to communicate with PC-B. What is the problem?',
    exhibit: q141Exhibit,
    options: [
      'The native VLAN should be VLAN 60.',
      'The native VLAN is being pruned from the link.',
      'The trunk has been configured with the switchport nonegotiate command.',
      'The VLAN that is used by PC-A is not in the list of allowed VLANs on the trunk.'
    ],
    answer: [3],
    topic: 'Topic 3.4.1',
    explanation: 'Because PC-A and PC-B are connected to different switches, traffic between them must flow over the trunk link. Trunks can be configured so that they only allow traffic for particular VLANs to cross the link. In this scenario, VLAN 60, the VLAN that is associated with PC-A and PC-B, has not been allowed across the link, as shown by the output of show interfaces trunk.'
  },
  {
    id: 142,
    type: 'single',
    question: 'A network administrator is configuring a WLAN. Why would the administrator use RADIUS servers on the network?',
    options: [
      'to centralize management of multiple WLANs',
      'to restrict access to the WLAN by authorized, authenticated users only',
      'to facilitate group configuration and management of multiple WLANs through a WLC',
      'to monitor the operation of the wireless network'
    ],
    answer: [1],
    topic: 'Topic 12.7.7',
    explanation: 'A RADIUS server is required for Enterprise security mode to provide Authentication, Authorization, and Accounting (AAA) services. Unlike the Personal mode which uses a single pre-shared key, RADIUS requires users to provide their own unique username and password. This allows the administrator to restrict access to authorized users only, centrally manage user accounts, and maintain a detailed audit trail of individual network activity.'
  },
  {
    id: 143,
    type: 'single',
    question: 'What is the effect of entering the switchport mode access configuration command on a switch?',
    options: [
      'It enables BPDU guard on a specific port.',
      'It manually enables a trunk link.',
      'It disables an unused port.',
      'It disables DTP on a non-trunking interface.'
    ],
    answer: [3],
    topic: 'Topic 11.2.2',
    explanation: 'The switchport mode access command puts an interface into permanent nontrunking mode. By explicitly defining the port as an access port, it disables DTP (auto trunking) negotiations, which is a critical security measure to mitigate VLAN hopping attacks where a threat actor might try to spoof trunking signals to access unauthorized VLANs.'
  },
  {
    id: 144,
    type: 'multiple',
    chooseCount: 2,
    question: 'A network administrator has configured a router for stateless DHCPv6 operation. However, users report that workstations are not receiving DNS server information. Which two router configuration lines should be verified to ensure that stateless DHCPv6 service is properly configured? (Choose two.)',
    options: [
      'The domain-name line is included in the ipv6 dhcp pool section.',
      'The dns-server line is included in the ipv6 dhcp pool section.',
      'The ipv6 nd other-config-flag is entered for the interface that faces the LAN segment.',
      'The address prefix line is included in the ipv6 dhcp pool section.',
      'The ipv6 nd managed-config-flag is entered for the interface that faces the LAN segment.'
    ],
    answer: [1, 2],
    topic: 'Topic 8.3.3',
    explanation: 'To use the stateless DHCPv6 method, the router must inform DHCPv6 clients to configure a SLAAC IPv6 address and contact the DHCPv6 server for additional configuration parameters, such as the DNS server address. This is done through the command ipv6 nd other-config-flag entered at the interface configuration mode. The DNS server address is indicated in the ipv6 dhcp pool configuration.'
  },
  {
    id: 145,
    type: 'single',
    question: 'A network administrator is configuring a WLAN. Why would the administrator disable the broadcast feature for the SSID?',
    options: [
      'to eliminate outsiders scanning for available SSIDs in the area',
      'to centralize management of multiple WLANs',
      'to facilitate group configuration and management of multiple WLANs through a WLC',
      'to provide prioritized service for time-sensitive applications'
    ],
    answer: [0],
    topic: 'Topic 12.7.2',
    explanation: 'Disabling the SSID broadcast feature, also known as SSID cloaking, prevents an Access Point (AP) from including the network name in its periodic beacon frames. While this does not provide strong security against professional attackers, it effectively hides the network from casual outsiders or unauthorized users scanning for available wireless networks, as they must manually configure the SSID on their devices to attempt a connection.'
  },
  {
    id: 146,
    type: 'single',
    question: 'Refer to the exhibit. An administrator is attempting to install an IPv6 static route on router R1 to reach the network attached to router R2. After the static route command is entered, connectivity to the network is still failing. What error has been made in the static route configuration?',
    exhibit: q146Exhibit,
    options: [
      'The next hop address is incorrect.',
      'The interface is incorrect.',
      'The destination network is incorrect.',
      'The network prefix is incorrect.'
    ],
    answer: [1],
    topic: 'Topic 15.1.2',
    explanation: 'In this example the interface in the static route is incorrect. The interface should be the exit interface on R1, which is s0/0/0.'
  },
  {
    id: 147,
    type: 'single',
    question: 'What action takes place when a frame entering a switch has a unicast destination MAC address that is not in the MAC address table?',
    options: [
      'The switch updates the refresh timer for the entry.',
      'The switch resets the refresh timer on all MAC address table entries.',
      'The switch replaces the old entry and uses the more current port.',
      'The switch will forward the frame out all ports except the incoming port.'
    ],
    answer: [3],
    topic: 'Topic 2.1.3',
    explanation: 'When a switch receives a frame with a unicast destination MAC address that is not in its MAC address table, it does not know which specific port to use for forwarding. Consequently, it treats the frame as an unknown unicast and floods it out of all available ports within the same VLAN, except for the ingress port (the port where the frame originally entered the switch).'
  },
  {
    id: 148,
    type: 'single',
    question: 'A junior technician was adding a route to a LAN router. A traceroute to a device on the new network revealed a wrong path and unreachable status. What should be done or checked?',
    options: [
      'Create a floating static route to that network.',
      'Check the configuration on the floating static route and adjust the AD.',
      'Check the configuration of the exit interface on the new static route.',
      'Verify that the static route to the server is present in the routing table.'
    ],
    answer: [2],
    topic: 'Topic 16.2.1',
    explanation: 'When a traceroute reveals a wrong path or unreachable status immediately after adding a static route, it typically indicates that the route was configured with an incorrect egress point; therefore, checking the exit interface is essential to ensure the router is forwarding packets toward the intended network segment rather than misdirecting them out a different physical or logical interface.'
  },
  {
    id: 149,
    type: 'single',
    question: 'What is the effect of entering the ip arp inspection vlan 10 configuration command on a switch?',
    options: [
      'It specifies the maximum number of L2 addresses allowed on a port.',
      'It enables DAI on specific switch interfaces previously configured with DHCP snooping.',
      'It enables DHCP snooping globally on a switch.',
      'It globally enables BPDU guard on all PortFast-enabled ports.'
    ],
    answer: [1],
    topic: 'Topic 11.4.2',
    explanation: 'The ip arp inspection vlan 10 global configuration command is used to enable Dynamic ARP Inspection (DAI) for the specified VLAN. DAI is a security feature that helps prevent ARP spoofing by intercepting ARP packets on untrusted ports and validating them against a DHCP snooping binding table; therefore, DHCP snooping must be enabled on the VLAN and trusted interfaces before DAI can operate.'
  },
  {
    id: 150,
    type: 'single',
    question: 'What protocol or technology manages trunk negotiations between switches?',
    options: [
      'VTP',
      'EtherChannel',
      'DTP',
      'STP'
    ],
    answer: [2],
    topic: 'Topic 3.5.1',
    explanation: 'Dynamic Trunking Protocol (DTP) is a Cisco proprietary protocol specifically designed to automatically manage trunk negotiation between neighboring switches. It operates on a point-to-point basis to determine whether a link should become a trunk or remain as an access port, thereby simplifying and speeding up the network configuration process.'
  },
  {
    id: 151,
    type: 'single',
    question: 'A network administrator is configuring a WLAN. Why would the administrator apply WPA2 with AES to the WLAN?',
    options: [
      'to reduce the risk of unauthorized APs being added to the network',
      'to centralize management of multiple WLANs',
      'to provide prioritized service for time-sensitive applications',
      'to provide privacy and integrity to wireless traffic by using encryption'
    ],
    answer: [3],
    topic: 'Topic 12.7.6',
    explanation: 'WPA2 utilizes Advanced Encryption Standard (AES) to protect wireless data. Encryption provides privacy by ensuring that even if data is intercepted, it cannot be deciphered in a reasonable amount of time. Furthermore, it ensures integrity through the use of CCMP, which allows receiving hosts to identify if the encrypted or non-encrypted bits have been altered during transmission.'
  },
  {
    id: 152,
    type: 'single',
    question: 'Users on a LAN are unable to get to a company web server but are able to get elsewhere. What should be done or checked?',
    options: [
      'Ensure that the old default route has been removed from the company edge routers.',
      'Verify that the static route to the server is present in the routing table.',
      'Check the configuration on the floating static route and adjust the AD.',
      'Create a floating static route to that network.'
    ],
    answer: [1],
    topic: 'Topic 16.2.3',
    explanation: 'When users can reach other destinations (including the internet) but cannot reach a specific internal company web server, the administrator should verify that the static route to the server is present in the routing table.'
  },
  {
    id: 153,
    type: 'single',
    question: 'What IPv6 prefix is designed for link-local communication?',
    options: [
      '2001::/3',
      'ff00::/8',
      'fc::/07',
      'fe80::/10'
    ],
    answer: [3],
    topic: 'Topic 1.5.3',
    explanation: 'IPv6 link-local addresses are designed for communication between devices on the same local network link and are not routable beyond that segment. The sources specify that these addresses always begin with the prefix FE80 (fe80::/10). Every IPv6-enabled interface is required to have a link-local address to facilitate local network functions.'
  },
  {
    id: 154,
    type: 'single',
    question: 'What is the effect of entering the ip dhcp snooping limit rate 6 configuration command on a switch?',
    options: [
      'It displays the IP-to-MAC address associations for switch interfaces.',
      'It enables port security globally on the switch.',
      'It restricts the number of discovery messages, per second, to be received on the interface.',
      'It dynamically learns the L2 address and copies it to the running configuration.'
    ],
    answer: [2],
    topic: 'Topic 11.3.3',
    explanation: 'The ip dhcp snooping limit rate command is used on untrusted interfaces to mitigate DHCP starvation attacks. It restricts the number of DHCP discovery messages that can be received on a port every second; if the limit (in this case, 6 packets per second) is exceeded, the interface can be placed into an error-disabled state to protect the DHCP server\'s resources.'
  },
  {
    id: 155,
    type: 'single',
    question: 'A network administrator is configuring a WLAN. Why would the administrator change the default DHCP IPv4 addresses on an AP?',
    options: [
      'to eliminate outsiders scanning for available SSIDs in the area',
      'to reduce the risk of unauthorized APs being added to the network',
      'to reduce outsiders intercepting data or accessing the wireless network by using a well-known address range',
      'to reduce the risk of interference by external devices such as microwave ovens'
    ],
    answer: [2],
    topic: 'Topic 13.1.3',
    explanation: 'Changing default DHCP IPv4 addresses is a fundamental security best practice because default IP ranges and management addresses for wireless routers are well-known and easily found on the internet, meaning that using a non-default range makes it more difficult for unauthorized outsiders to identify the network\'s structure or gain access to the device\'s management interface.'
  },
  {
    id: 156,
    type: 'single',
    question: 'What is the effect of entering the ip arp inspection validate src-mac configuration command on a switch?',
    options: [
      'It checks the source L2 address in the Ethernet header against the sender L2 address in the ARP body.',
      'It disables all trunk ports.',
      'It displays the IP-to-MAC address associations for switch interfaces.',
      'It enables portfast on a specific switch interface.'
    ],
    answer: [0],
    topic: 'Topic 11.4.3',
    explanation: 'The ip arp inspection validate src-mac command is a supplemental DAI feature used to prevent ARP spoofing. It specifically instructs the switch to check the source MAC address in the Ethernet header and compare it against the sender MAC address found in the body of the ARP packet. If these two Layer 2 addresses do not match, the ARP packet is considered invalid and is dropped.'
  },
  {
    id: 157,
    type: 'single',
    question: 'What protocol or technology is a Cisco proprietary protocol that is automatically enabled on 2960 switches?',
    options: [
      'DTP',
      'STP',
      'VTP',
      'EtherChannel'
    ],
    answer: [0],
    topic: 'Topic 3.5.1',
    explanation: 'Dynamic Trunking Protocol (DTP) is a Cisco proprietary protocol that is automatically enabled on Catalyst 2960 and 3650 Series switches. Its default state on these switches is dynamic auto, which allows the interface to automatically negotiate a trunk link if the neighboring device is set to trunk or desirable mode. While Spanning Tree Protocol (STP) is also enabled by default, the base protocol (802.1D) is an IEEE standard, and EtherChannel must be manually configured.'
  },
  {
    id: 158,
    type: 'single',
    question: 'What address and prefix length is used when configuring an IPv6 default static route?',
    options: [
      '::/0',
      'FF02::1/8',
      '0.0.0.0/0',
      '::1/128'
    ],
    answer: [0],
    topic: 'Topic 15.3.1',
    explanation: 'The IPv6 address and prefix for a default static route is ::/0. This represents all zeros in the address and a prefix length of zero.'
  },
  {
    id: 159,
    type: 'multiple',
    chooseCount: 2,
    question: 'What are two characteristics of Cisco Express Forwarding (CEF)? (Choose two.)',
    options: [
      'When a packet arrives on a router interface, it is forwarded to the control plane where the CPU matches the destination address with a matching routing table entry.',
      'This is the fastest forwarding mechanism on Cisco routers and multilayer switches.',
      'With this switching method, flow information for a packet is stored in the fast-switching cache to forward future packets to the same destination without CPU intervention.',
      'Packets are forwarded based on information in the FIB and an adjacency table.',
      'When a packet arrives on a router interface, it is forwarded to the control plane where the CPU searches for a match in the fast-switching cache.'
    ],
    answer: [1, 3],
    topic: 'Topic 14.2.3',
    explanation: 'Cisco Express Forwarding (CEF) builds a forwarding information base (FIB) and an adjacency table to be able to route packets quicker than traditional packet forwarding methods can.'
  },
  {
    id: 160,
    type: 'single',
    question: 'Which term describes the role of a Cisco switch in the 802.1X port-based access control?',
    options: [
      'agent',
      'supplicant',
      'authenticator',
      'authentication server'
    ],
    answer: [2],
    topic: 'Topic 10.2.6',
    explanation: '802.1X port-based authentication defines specific roles for the devices in the network:\nClient (Supplicant) – The device that requests access to LAN and switch services\nSwitch (Authenticator) – Controls physical access to the network based on the authentication status of the client\nAuthentication server – Performs the actual authentication of the client'
  },
  {
    id: 161,
    type: 'single',
    question: 'Which Cisco solution helps prevent ARP spoofing and ARP poisoning attacks?',
    options: [
      'Dynamic ARP Inspection',
      'IP Source Guard',
      'DHCP Snooping',
      'Port Security'
    ],
    answer: [0],
    topic: 'Topic 10.3.3',
    explanation: 'Dynamic ARP Inspection (DAI) is a security feature designed to mitigate ARP spoofing and ARP poisoning attacks. It works by intercepting all ARP requests and replies on untrusted ports and verifying each packet for a valid IP-to-MAC address binding. DAI relies on the DHCP snooping binding table to identify legitimate addresses, dropping and logging any invalid ARP messages to prevent a threat actor from poisoning the ARP caches of other devices on the network.'
  },
  {
    id: 162,
    type: 'single',
    question: 'What is an advantage of PVST+?',
    options: [
      'PVST+ optimizes performance on the network through autoselection of the root bridge.',
      'PVST+ reduces bandwidth consumption compared to traditional implementations of STP that use CST.',
      'PVST+ requires fewer CPU cycles for all the switches in the network.',
      'PVST+ optimizes performance on the network through load sharing.'
    ],
    answer: [3],
    topic: 'Topic 5.3.1',
    explanation: 'PVST+ results in optimum load balancing. However, this is accomplished by manually configuring switches to be elected as root bridges for different VLANs on the network. The root bridges are not automatically selected. Furthermore, having spanning-tree instances for each VLAN actually consumes more bandwidth and it increases the CPU cycles for all the switches in the network.'
  },
  {
    id: 163,
    type: 'single',
    question: 'What protocol or technology uses a standby router to assume packet-forwarding responsibility if the active router fails?',
    options: [
      'EtherChannel',
      'DTP',
      'HSRP',
      'VTP'
    ],
    answer: [2],
    topic: 'Topic 9.2.1',
    explanation: 'Hot Standby Router Protocol (HSRP) is a Cisco-proprietary protocol designed to provide first-hop redundancy. In an HSRP group, one router is elected as the active device to forward packets while another acts as the standby router. The standby router\'s function is to monitor the operational status of the active router and assume packet-forwarding responsibility immediately if the active router fails, ensuring high network availability for hosts.'
  },
  {
    id: 164,
    type: 'single',
    question: 'What is the effect of entering the show ip dhcp snooping binding configuration command on a switch?',
    options: [
      'It switches a trunk port to access mode.',
      'It checks the source L2 address in the Ethernet header against the sender L2 address in the ARP body.',
      'It restricts the number of discovery messages, per second, to be received on the interface.',
      'It displays the IP-to-MAC address associations for switch interfaces.'
    ],
    answer: [3],
    topic: 'Topic 11.3.4',
    explanation: 'The show ip dhcp snooping binding command is used to display the DHCP snooping binding table. This table records the associations (bindings) between the source MAC addresses of devices on untrusted ports and the IPv4 addresses assigned to them by a legitimate DHCP server.'
  },
  {
    id: 165,
    type: 'single',
    question: 'What action takes place when the source MAC address of a frame entering a switch is in the MAC address table?',
    options: [
      'The switch forwards the frame out of the specified port.',
      'The switch updates the refresh timer for the entry.',
      'The switch replaces the old entry and uses the more current port.',
      'The switch adds a MAC address table entry for the destination MAC address and the egress port.'
    ],
    answer: [1],
    topic: 'Topic 2.1.3',
    explanation: 'Every frame entering a switch is checked for new information. If the source MAC address is already present in the MAC address table, the switch simply updates the refresh timer for that entry to prevent it from aging out and being deleted. If the address exists in the table but appears on a different port, the switch will then update the entry with the more current port number.'
  },
  {
    id: 166,
    type: 'single',
    question: 'A small publishing company has a network design such that when a broadcast is sent on the LAN, 200 devices receive the transmitted broadcast. How can the network administrator reduce the number of devices that receive broadcast traffic?',
    options: [
      'Add more switches so that fewer devices are on a particular switch.',
      'Replace the switches with switches that have more ports per switch. This will allow more devices on a particular switch.',
      'Segment the LAN into smaller LANs and route between them.',
      'Replace at least half of the switches with hubs to reduce the size of the broadcast domain.'
    ],
    answer: [2],
    topic: 'Topic 3.1.2',
    explanation: 'By dividing the one big network into two smaller networks, the network administrator has created two smaller broadcast domains. When a broadcast is sent on the network now, the broadcast will only be sent to the devices on the same Ethernet LAN. The other LAN will not receive the broadcast.'
  },
  {
    id: 167,
    type: 'single',
    question: 'What defines a host route on a Cisco router?',
    options: [
      'The link-local address is added automatically to the routing table as an IPv6 host route.',
      'An IPv4 static host route configuration uses a destination IP address of a specific device and a /32 subnet mask.',
      'A host route is designated with a C in the routing table.',
      'A static IPv6 host route must include the interface type and the interface number of the next hop router.'
    ],
    answer: [1],
    topic: 'Topic 15.5.1',
    explanation: 'A host route is an IPv4 address with a 32-bit mask, or an IPv6 address with a 128-bit mask. When an active interface on a router is configured with an IPv4 or IPv6 address, a local host route is automatically added to the routing table. A host route is marked with L in the output of the routing table.'
  },
  {
    id: 168,
    type: 'single',
    question: 'What else is required when configuring an IPv6 static route using a next-hop link-local address?',
    options: [
      'administrative distance',
      'ip address of the neighbor router',
      'network number and subnet mask on the interface of the neighbor router',
      'interface number and type'
    ],
    answer: [3],
    topic: 'Topic 15.2.6',
    explanation: 'When configuring an IPv6 static route with a next-hop link-local address, the router requires a fully specified static route, which includes both the next-hop address and the interface number and type (exit interface). This is necessary because link-local addresses are only unique to a specific link and are not contained in the IPv6 routing table.'
  },
  {
    id: 169,
    type: 'multiple',
    chooseCount: 2,
    question: 'A technician is configuring a wireless network for a small business using a SOHO wireless router. Which two authentication methods are used, if the router is configured with WPA2? (Choose two.)',
    options: [
      'personal',
      'AES',
      'TKIP',
      'WEP',
      'enterprise'
    ],
    answer: [0, 4],
    topic: 'Topic 12.7.5',
    explanation: 'WPA2 provides two primary authentication modes: Personal (WPA2-PSK), which uses a pre-shared key for home or small office environments, and Enterprise (WPA2-Enterprise), which requires a RADIUS server for centralized user authentication via 802.1X. AES and TKIP are encryption protocols used to protect the data, not authentication methods themselves, while WEP is an obsolete legacy standard that is separate from WPA2.'
  },
  {
    id: 170,
    type: 'single',
    question: 'Which mitigation technique would prevent rogue servers from providing false IPv6 configuration parameters to clients?',
    options: [
      'enabling DHCPv6 Guard',
      'enabling RA Guard',
      'implementing port security on edge ports',
      'disabling CDP on edge ports'
    ],
    answer: [0],
    topic: 'Topic 11.6.2',
    explanation: 'DHCPv6 Guard is a feature designed to ensure that rogue DHCPv6 servers are not able to hand out addresses to clients, redirect client traffic, or starve out the DHCPv6 server and cause a DoS attack. DHCPv6 Guard requires a policy to be configured in DHCP Guard configuration mode, and DHCPv6 Guard is enabled on an interface-by-interface basis.'
  },
  {
    id: 171,
    type: 'multiple',
    chooseCount: 2,
    question: 'A PC has sent an RS message to an IPv6 router attached to the same network. Which two pieces of information will the router send to the client? (Choose two.)',
    options: [
      'prefix length',
      'subnet mask in dotted decimal notation',
      'domain name',
      'administrative distance',
      'prefix',
      'DNS server IP address'
    ],
    answer: [0, 4],
    topic: 'Topic 8.2.4',
    explanation: 'Router is part of the IPv6 all-routers group and received the RS message. It generates an RA containing the local network prefix and prefix length (e.g., 2001:db8:acad:1::/64).'
  },
  {
    id: 172,
    type: 'single',
    question: 'While attending a conference, participants are using laptops for network connectivity. When a guest speaker attempts to connect to the network, the laptop fails to display any available wireless networks. The access point must be operating in which mode?',
    options: [
      'mixed',
      'passive',
      'active',
      'open'
    ],
    answer: [2],
    topic: 'Topic 12.3.7',
    explanation: 'Active is a mode used to configure an access point so that clients must know the SSID to connect to the access point. APs and wireless routers can operate in a mixed mode meaning that multiple wireless standards are supported. Open is an authentication mode for an access point that has no impact on the listing of available wireless networks for a client. When an access point is configured in passive mode, the SSID is broadcast so that the name of wireless network will appear in the listing of available networks for clients.'
  },
  {
    id: 173,
    type: 'multiple',
    chooseCount: 3,
    question: 'Which three components are combined to form a bridge ID?',
    options: [
      'extended system ID',
      'cost',
      'IP address',
      'bridge priority',
      'MAC address',
      'port ID'
    ],
    answer: [0, 3, 4],
    topic: 'Topic 5.2.1',
    explanation: 'The three components that are combined to form a bridge ID are bridge priority, extended system ID, and MAC address.'
  },
  {
    id: 174,
    type: 'single',
    question: 'On a Cisco 3504 WLC Summary page (Advanced > Summary), which tab allows a network administrator to configure a particular WLAN with a WPA2 policy?',
    options: [
      'SECURITY',
      'WIRELESS',
      'WLANs',
      'MANAGEMENT'
    ],
    answer: [2],
    topic: 'Topic 13.2.6',
    explanation: 'To configure or edit settings for a particular WLAN, including its WPA2 security policy, a network administrator must first navigate to the WLANs tab from the top-level menu of the WLC. Once a specific WLAN is selected or created, the administrator can access its individual Security sub-tab to enable WPA2 and set encryption parameters. The top-level SECURITY tab is used for global security configurations, such as defining RADIUS or SNMP servers, rather than configuring specific WLAN profiles.'
  }
];
