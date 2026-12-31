## Preserve the capture context

A packet capture is a record from a particular sensor, interface, filter, and time window—not a complete view of everything that happened on a network. Record who collected it, where the sensor sat, the capture filters and snap length, start and end times with timezone, packet drops, and the hash of the original PCAP. Analyze a copy.

Before inspecting payloads, confirm the collection is authorized and minimize unrelated personal or sensitive data. Retention and access controls matter: captures can contain credentials, private messages, and other data not relevant to the incident.

## Move from packets to conversations

A disciplined analysis moves from the broad to the specific:

1. Inspect capture statistics and protocol distribution.
2. Identify hosts and time ranges relevant to the case.
3. Filter for a protocol or indicator, then validate the filter.
4. Follow a stream to understand a conversation in sequence.
5. Export objects only when needed, recording the packet references and hash.

Wireshark and `tshark` expose packet fields and reassembly tools. A display filter changes what is shown; it does not change the source capture. A capture filter, by contrast, affects what was recorded in the first place.

## Treat patterns as hypotheses

Repeated DNS requests at regular intervals may resemble beaconing, but software updates, monitoring agents, and ordinary retries can look similar. Compare timing, query names, response codes, resolved addresses, surrounding connections, and endpoint process data. Validate whether the sensor’s clock and host time are aligned before combining timelines.

| Observation | A careful statement |
| --- | --- |
| Same name queried every minute | “The capture contains repeated queries at roughly one-minute intervals.” |
| Host opened a connection after resolution | “A connection followed the DNS response in this capture.” |
| Unusual destination or payload | “This merits correlation with endpoint and threat-intelligence context.” |

Do not call traffic command-and-control solely because it is periodic or unfamiliar. Packet contents, endpoint context, and independent evidence should support stronger conclusions.

## Know what a PCAP cannot tell you

Encryption may hide application content while leaving timing and endpoint metadata visible. Sampling, packet loss, asymmetric routing, filters, or a sensor outside the relevant path can leave gaps. A missing packet in one capture does not establish that it never crossed the network.

Preserve raw packets and the capture configuration, cite packet numbers or frame times in findings, and include the exact filters and tool versions so another analyst can reproduce the view. The lab analyzes a synthetic DNS summary; no network traffic is sent or captured.
