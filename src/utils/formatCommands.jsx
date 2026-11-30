import React from 'react';

/**
 * Matches Cisco IOS configuration and verification CLI commands
 * without matching ordinary English prose.
 */
const IOS_COMMAND_REGEX = new RegExp(
  [
    // Prompted configuration lines, e.g. "R2(config)# ip route ...", "(config-if)# no switchport"
    '(?:[A-Za-z0-9_-]*\\(config(?:-[a-z0-9-]+)?\\)#\\s*[^\\n]+)',
    // Privileged EXEC prompted lines, e.g. "Sw1# show vlan"
    '(?:[A-Za-z0-9_-]+#\\s*(?:show|erase|delete|copy|configure|reload|debug|clear|ping|traceroute|ip|ipv6|no)\\b[^\\n]+)',
    // Static IPv4 & IPv6 route commands
    '\\bno\\s+ip\\s+route\\b',
    '\\bip\\s+route\\s+(?:\\d{1,3}\\.){3}\\d{1,3}\\s+(?:\\d{1,3}\\.){3}\\d{1,3}\\s+(?:(?:[Ss]erial|[Ff]ast[Ee]thernet|[Gg]igabit[Ee]thernet|[Ss]|[Gg]i?|[Ff]a?)\\s*\\d+(?:\\/\\d+)+|(?:\\d{1,3}\\.){3}\\d{1,3})(?:\\s+\\d+)?\\b',
    '\\bipv6\\s+route\\s+[0-9a-fA-F:]+\\/\\d+(?:\\s+(?:(?:[Ss]erial|[Ff]ast[Ee]thernet|[Gg]igabit[Ee]thernet|[Ss]|[Gg]i?|[Ff]a?)\\s*\\d+(?:\\/\\d+)+))?(?:\\s+[0-9a-fA-F]*:[0-9a-fA-F:]+)?',
    // show commands
    '\\bshow\\s+(?:ipv6\\s+dhcp\\s+pool|ipv6\\s+route|ip\\s+dhcp\\s+snooping\\s+binding|ip\\s+interface\\s+brief|ip\\s+route|standby\\s+brief|port-security\\s+interface\\s+[a-zA-Z]+\\s*\\d+(?:\\/\\d+)*|spanning-tree|interfaces|vlan|running-config|startup-config|mac-address-table|etherchannel\\s+summary)\\b',
    // IP / IPv6 config commands
    '\\bip\\s+arp\\s+inspection\\s+(?:vlan\\s+\\d+|validate\\s+[a-z-]+)\\b',
    '\\bip\\s+dhcp\\s+snooping(?:\\s+limit\\s+rate\\s+\\d+|\\s+trust)?\\b',
    '\\bip\\s+address\\s+dhcp\\b',
    '\\bip\\s+address\\s+(?:\\d{1,3}\\.){3}\\d{1,3}\\s+(?:\\d{1,3}\\.){3}\\d{1,3}\\b',
    '\\bip\\s+helper-address(?:\\s+(?:\\d{1,3}\\.){3}\\d{1,3})?\\b',
    '\\bip\\s+routing\\b',
    '\\bipv6\\s+unicast-routing\\b',
    '\\bipv6\\s+nd\\s+(?:other-config-flag|managed-config-flag)\\b',
    '\\bipv6\\s+dhcp\\s+(?:server\\s+[A-Za-z0-9_-]+|pool(?:\\s+[A-Z0-9_-]+)?)\\b',
    // Switchport, STP, EtherChannel, dot1Q commands
    '\\bno\\s+switchport\\b',
    '\\bswitchport\\s+(?:access\\s+vlan\\s+\\d+|mode\\s+(?:access|trunk|dynamic\\s+(?:auto|desirable))|port-security(?:\\s+(?:maximum\\s+\\d+|mac-address(?:\\s+sticky)?|violation\\s+(?:protect|restrict|shutdown)))?|nonegotiate|trunk\\s+(?:native\\s+vlan\\s+\\d+|allowed\\s+vlan\\s+[0-9,-]+|encapsulation\\s+dot1[qQ]))\\b',
    '\\bspanning-tree\\s+portfast(?:\\s+bpduguard\\s+default)?\\b',
    '\\bchannel-group\\s+\\d+\\s+mode\\s+(?:active|passive|desirable|auto|on)\\b',
    '\\bencapsulation\\s+dot1[qQ](?:\\s+\\d+(?:\\s+native)?)?\\b',
    // Interface, VLAN, shutdown, erase/delete commands
    '\\binterface\\s+range\\s+[a-zA-Z]+\\s*\\d+(?:\\/\\d+)+\\s*-\\s*\\d+\\b',
    '\\binterface\\s+(?:port-channel\\s+\\d+|vlan(?:\\s+\\d+)?|(?:[Gg]igabit[Ee]thernet|[Ff]ast[Ee]thernet|[Ss]erial)\\s*\\d+(?:\\/\\d+)*(?:\\.\\d+)?)\\b',
    '\\bno\\s+vlan\\s+\\d+\\b',
    '(?:^|\\n)vlan\\s+\\d+(?=$|\\n)',
    '\\bno\\s+shutdown\\b',
    '\\bshutdown(?=\\s+(?:configuration\\s+)?command\\b)',
    '\\berase\\s+startup-config\\b',
    '\\bdelete\\s+(?:flash:)?vlan\\.dat\\b',
    // DHCP / DHCPv6 pool subcommands
    '\\bprefix-delegation\\s+[0-9a-fA-F:]+\\/\\d+(?:\\s+[0-9a-fA-F]+)?\\b',
    '\\bdns-server(?:\\s+(?:[0-9a-fA-F]*:[0-9a-fA-F:]+|(?:\\d{1,3}\\.){3}\\d{1,3}))?\\b',
    '\\bdefault-router(?:\\s+(?:\\d{1,3}\\.){3}\\d{1,3})?\\b',
    '\\bdomain-name(?:\\s+[a-zA-Z0-9-]+\\.[a-zA-Z0-9.-]+)?\\b',
    '\\baddress\\s+prefix(?=\\s+line\\b|\\s+[0-9a-fA-F:]+\\/\\d+)'
  ].join('|'),
  'g'
);

/**
 * Splits a single line of text into plain text and highlighted `<code className="ios-cmd">` spans.
 */
export function renderFormattedLine(line, keyPrefix = 'l') {
  if (!line) return line;
  IOS_COMMAND_REGEX.lastIndex = 0;

  const nodes = [];
  let lastIndex = 0;
  let match;
  let partIdx = 0;

  while ((match = IOS_COMMAND_REGEX.exec(line)) !== null) {
    let start = match.index;
    let matchedText = match[0];

    // If matched a leading newline (from (?:^|\n)vlan), advance start past it
    if (matchedText.startsWith('\n')) {
      start += 1;
      matchedText = matchedText.slice(1);
    }

    // Avoid capturing trailing sentence punctuation if any slipped in
    if (start > lastIndex) {
      nodes.push(line.slice(lastIndex, start));
    }

    nodes.push(
      <code key={`${keyPrefix}-cmd-${partIdx++}`} className="ios-cmd">
        {matchedText}
      </code>
    );

    lastIndex = start + matchedText.length;
  }

  if (nodes.length === 0) return line;

  if (lastIndex < line.length) {
    nodes.push(line.slice(lastIndex));
  }

  return nodes;
}

/**
 * Formats multi-line text, preserving line breaks and highlighting all IOS commands.
 */
export function renderFormattedText(text, keyPrefix = 't') {
  if (!text) return null;
  const lines = text.split('\n');
  return lines.map((line, idx) => (
    <React.Fragment key={`${keyPrefix}-${idx}`}>
      {idx > 0 && <br />}
      {renderFormattedLine(line, `${keyPrefix}-${idx}`)}
    </React.Fragment>
  ));
}

export { IOS_COMMAND_REGEX };
