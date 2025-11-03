import { Topic, Achievement } from './types';

// Icons
import SubnettingIcon from './components/icons/SubnettingIcon';
import VlanIcon from './components/icons/VlanIcon';
import TreeIcon from './components/icons/TreeIcon';
import RouterIcon from './components/icons/RouterIcon';
import PortsIcon from './components/icons/PortsIcon';
import NatIcon from './components/icons/NatIcon';
import DhcpIcon from './components/icons/DhcpIcon';
import WiresharkIcon from './components/icons/WiresharkIcon';
import CiaIcon from './components/icons/CiaIcon';
import LockIcon from './components/icons/LockIcon';
import TlsIcon from './components/icons/TlsIcon';
import HashingIcon from './components/icons/HashingIcon';
import CertificateIcon from './components/icons/CertificateIcon';
import MitMIcon from './components/icons/MitMIcon';
import PhishingIcon from './components/icons/PhishingIcon';
import SqlIcon from './components/icons/SqlIcon';
import DdosIcon from './components/icons/DdosIcon';
import RansomwareIcon from './components/icons/RansomwareIcon';
import FirewallIcon from './components/icons/FirewallIcon';
import TomsIcon from './components/icons/TomsIcon';
import LinuxIcon from './components/icons/LinuxIcon';
import WindowsIcon from './components/icons/WindowsIcon';
import ActiveDirectoryIcon from './components/icons/ActiveDirectoryIcon';
import PowerShellIcon from './components/icons/PowerShellIcon';
import AuthIcon from './components/icons/AuthIcon';
import NetworkIcon from './components/icons/NetworkIcon';
import SecurityIcon from './components/icons/SecurityIcon';
import BrainIcon from './components/icons/BrainIcon';
import TrophyIcon from './components/icons/TrophyIcon';


// Diagrams
import SubnettingDiagram from './components/diagrams/SubnettingDiagram';
import BinaryConversionDiagram from './components/diagrams/BinaryConversionDiagram';
import VlanDiagram from './components/diagrams/VlanDiagram';
import StpDiagram from './components/diagrams/StpDiagram';
import FhrpDiagram from './components/diagrams/FhrpDiagram';
import PortsDiagram from './components/diagrams/PortsDiagram';
import NatDiagram from './components/diagrams/NatDiagram';
import NatPatDiagram from './components/diagrams/NatPatDiagram';
import DhcpDiagram from './components/diagrams/DhcpDiagram';
import CiaDiagram from './components/diagrams/CiaDiagram';
import SymmetricEncryptionDiagram from './components/diagrams/SymmetricEncryptionDiagram';
import AsymmetricEncryptionDiagram from './components/diagrams/AsymmetricEncryptionDiagram';
import HybridEncryptionDiagram from './components/diagrams/HybridEncryptionDiagram';
import TlsHandshakeDiagram from './components/diagrams/TlsHandshakeDiagram';
import HashingDiagram from './components/diagrams/HashingDiagram';
import CertificateDiagram from './components/diagrams/CertificateDiagram';
import MitmDiagram from './components/diagrams/MitmDiagram';
import PhishingDiagram from './components/diagrams/PhishingDiagram';
import SqlInjectionDiagram from './components/diagrams/SqlInjectionDiagram';
import DdosDiagram from './components/diagrams/DdosDiagram';
import RansomwareDiagram from './components/diagrams/RansomwareDiagram';
import StatefulStatelessDiagram from './components/diagrams/StatefulStatelessDiagram';
import FirewallRulesDiagram from './components/diagrams/FirewallRulesDiagram';
import TomsDiagram from './components/diagrams/TomsDiagram';
import LinuxPermissionsDiagram from './components/diagrams/LinuxPermissionsDiagram';
import ActiveDirectoryDiagram from './components/diagrams/ActiveDirectoryDiagram';
import RbacDiagram from './components/diagrams/RbacDiagram';
import PowerShellPipelineDiagram from './components/diagrams/PowerShellPipelineDiagram';
import Ipv6SubnettingDiagram from './components/diagrams/Ipv6SubnettingDiagram';
import PortsTable from './components/diagrams/PortsTable';
import WiresharkDiagram from './components/diagrams/WiresharkDiagram';

export const TOPICS: Topic[] = [
  // Netzwerk
  {
    id: 'subnetting',
    title: 'Subnetting & Binär',
    description: 'Lerne, wie man Netzwerke in kleinere Subnetze unterteilt und IP-Adressen binär darstellt.',
    category: 'Netzwerk',
    Icon: SubnettingIcon,
    contentBlocks: [
      { type: 'heading', text: 'Grundlagen des Subnettings' },
      { type: 'paragraph', text: 'Subnetting ist die Technik, ein großes IP-Netzwerk in kleinere, managebare Unternetze (Subnetze) aufzuteilen. Dies verbessert die Sicherheit durch Isolation, die Organisation durch Strukturierung und die Performance durch die Verkleinerung von Broadcast-Domänen. Der Schlüssel dazu ist die Subnetzmaske, die in CIDR-Notation (z.B. /24) die Länge des Netzwerkanteils angibt. Indem man Bits vom Host-Anteil "borgt" und dem Netzwerk-Anteil hinzufügt, vergrößert man den Netzwerkanteil und schafft so neue, kleinere Subnetze. Jedes Subnetz hat eine eigene Netzwerk- und Broadcast-Adresse, die nicht für Hosts verwendet werden können.' },
      { type: 'diagram', Diagram: SubnettingDiagram },
      { type: 'heading', text: 'Binärumrechnung für IP-Adressen' },
      { type: 'paragraph', text: 'Um Subnetting zu verstehen, ist es essenziell, IP-Adressen von ihrer dezimalen in ihre binäre Darstellung umzurechnen. Jedes Oktett einer IPv4-Adresse entspricht 8 Bits. Die Umrechnung ist die Basis, um mithilfe der bitweisen UND-Verknüpfung zwischen IP-Adresse und Subnetzmaske die Netzwerkadresse zu berechnen. Dies visualisiert, wie durch das "Borgen" von Host-Bits neue Subnetz-Bits entstehen und wie viele Subnetze und Hosts pro Subnetz möglich sind.' },
      { type: 'diagram', Diagram: BinaryConversionDiagram },
      { type: 'heading', text: 'Subnetting in IPv6' },
      { type: 'paragraph', text: 'IPv6-Subnetting folgt einer anderen Philosophie. Aufgrund des riesigen Adressraums ist das Ziel nicht das Sparen von Adressen, sondern eine logische und hierarchische Strukturierung. Der Standard sieht vor, dass Endkundennetze eine /64-Präfixlänge verwenden. Einem Unternehmen wird oft ein /48-Präfix zugewiesen, was 16 Bits für das Subnetting lässt und somit die Erstellung von 65.536 separaten /64-Subnetzen ermöglicht. Das Subnetting erfolgt hier durch einfaches Hochzählen im Subnetz-ID-Teil der Adresse.'},
      { type: 'diagram', Diagram: Ipv6SubnettingDiagram },
    ]
  },
  {
    id: 'vlans',
    title: 'VLANs',
    description: 'Verstehe, wie Virtuelle LANs logische Netzwerktrennung auf physischer Infrastruktur ermöglichen.',
    category: 'Netzwerk',
    Icon: VlanIcon,
    contentBlocks: [
        { type: 'heading', text: 'Was ist ein VLAN?' },
        { type: 'paragraph', text: 'Ein VLAN (Virtual Local Area Network) ermöglicht es, Geräte in einem physischen Netzwerk logisch so zu gruppieren, als ob sie sich in getrennten Netzwerken befänden, obwohl sie am selben Switch angeschlossen sein können. Jedes VLAN ist eine eigene Broadcast-Domäne, was Broadcast-Stürme verhindert und die Netzwerkleistung verbessert. Die Kommunikation zwischen verschiedenen VLANs erfordert einen Router oder einen Layer-3-Switch (Inter-VLAN-Routing), was eine gezielte Sicherheitskontrolle über Access Control Lists (ACLs) ermöglicht.' },
        { type: 'diagram', Diagram: VlanDiagram },
        { type: 'heading', text: 'Trunk- vs. Access-Ports' },
        { type: 'paragraph', text: 'Ein Access-Port ist einem einzelnen VLAN zugeordnet und verbindet Endgeräte wie PCs oder Drucker. Ein Trunk-Port kann den Verkehr von mehreren VLANs gleichzeitig transportieren. Dies wird durch das Tagging-Protokoll IEEE 802.1Q realisiert, das jedem Ethernet-Frame eine 4-Byte-VLAN-ID hinzufügt. Trunks werden typischerweise zur Verbindung von Switches untereinander verwendet. Der "Native VLAN" ist ein spezielles VLAN auf einem Trunk, dessen Frames ungetaggt übertragen werden, was eine potenzielle Sicherheitslücke (VLAN Hopping) darstellen kann.' },

    ]
  },
   {
    id: 'stp',
    title: 'Spanning Tree Protocol',
    description: 'Erfahre, wie STP Schleifen in redundanten Layer-2-Netzwerken verhindert.',
    category: 'Netzwerk',
    Icon: TreeIcon,
    contentBlocks: [
        { type: 'heading', text: 'Der Zweck von STP' },
        { type: 'paragraph', text: 'In Netzwerken mit redundanten Wegen zwischen Switches können ohne Schutzmechanismen Layer-2-Schleifen entstehen. Diese führen zu Broadcast-Stürmen, MAC-Tabellen-Instabilität und mehrfacher Frame-Zustellung, was das Netzwerk lahmlegt. Das Spanning Tree Protocol (STP) löst dieses Problem, indem es eine schleifenfreie logische Topologie aufbaut. Es wählt einen Root-Switch (Root Bridge) und blockiert dann strategisch redundante Ports, um Schleifen zu verhindern. Fällt ein aktiver Pfad aus, kann STP einen blockierten Port reaktivieren, um die Konnektivität aufrechtzuerhalten.' },
        { type: 'diagram', Diagram: StpDiagram },
        { type: 'heading', text: 'Wahlprozess und Port-Zustände' },
        { type: 'paragraph', text: 'Die Wahl der Root Bridge basiert auf der Bridge-ID (Priorität + MAC-Adresse); der Switch mit der niedrigsten ID gewinnt. Von dort aus werden die schnellsten Pfade als Root Ports und Designated Ports bestimmt. Alle anderen Ports gehen in den Blocking-Zustand. STP-Ports durchlaufen mehrere Zustände: Blocking, Listening, Learning und Forwarding. Schnellere Varianten wie RSTP (Rapid STP) haben diesen Prozess optimiert, um die Konvergenzzeit von bis zu 50 Sekunden auf wenige Sekunden zu verkürzen. Sicherheitsfunktionen wie BPDU Guard deaktivieren Ports, an denen unerwartet STP-Nachrichten (BPDUs) empfangen werden, um Manipulationen zu verhindern.' },
    ]
  },
  {
    id: 'fhrp',
    title: 'FHRP',
    description: 'Konzepte wie HSRP und VRRP zur Schaffung redundanter Default Gateways.',
    category: 'Netzwerk',
    Icon: RouterIcon,
    contentBlocks: [
        { type: 'heading', text: 'First Hop Redundancy' },
        { type: 'paragraph', text: 'First Hop Redundancy Protocols (FHRPs) eliminieren den Single Point of Failure des Default Gateways. Mehrere physische Router arbeiten zusammen und teilen sich eine virtuelle IP- und MAC-Adresse. Für die Endgeräte im Netz sieht es so aus, als gäbe es nur einen einzigen, immer verfügbaren Router. Einer der physischen Router agiert als aktiver Router, während die anderen im Standby-Modus warten. Fällt der aktive Router aus, übernimmt einer der Standby-Router nahtlos seine Funktion, ohne dass die Clients ihre Konfiguration ändern müssen, was eine hohe Verfügbarkeit gewährleistet.' },
        { type: 'diagram', Diagram: FhrpDiagram },
        { type: 'heading', text: 'HSRP vs. VRRP vs. GLBP' },
        { type: 'paragraph', text: 'Die gängigsten Protokolle sind HSRP (Cisco-proprietär) und VRRP (offener Standard). Beide funktionieren nach einem ähnlichen Aktiv/Standby-Prinzip, bei dem der Router mit der höchsten Priorität aktiv wird. Sie unterscheiden sich in Details wie Terminologie (Active/Standby vs. Master/Backup) und Timer-Werten. Eine weitere Cisco-Lösung ist GLBP (Gateway Load Balancing Protocol), das nicht nur Redundanz, sondern auch Lastenverteilung ermöglicht, indem es Anfragen auf mehrere aktive Router verteilt und jedem Client eine andere virtuelle MAC-Adresse zuweist.' },
    ]
  },
  {
    id: 'ports',
    title: 'Wichtige Ports',
    description: 'Eine Übersicht der gängigsten TCP- und UDP-Ports und ihrer zugehörigen Dienste.',
    category: 'Netzwerk',
    Icon: PortsIcon,
    contentBlocks: [
        { type: 'heading', text: 'Netzwerk-Ports verstehen' },
        { type: 'paragraph', text: 'Ports sind wie nummerierte Türen auf einem Computer, die es ermöglichen, mehrere Netzwerkverbindungen gleichzeitig zu verwalten. In Kombination mit einer IP-Adresse bilden sie einen "Socket" (z.B. 192.168.1.10:443), der eine spezifische Verbindung zu einem bestimmten Dienst eindeutig identifiziert. Ports sind in drei Bereiche unterteilt: Well-known Ports (0-1023) für Standarddienste, Registered Ports (1024-49151) für Anwendungen und Dynamic/Private Ports (49152-65535) für ausgehende Client-Verbindungen. TCP ist verbindungsorientiert und zuverlässig (Drei-Wege-Handshake), während UDP verbindungslos und schneller, aber unzuverlässig ist.' },
        { type: 'diagram', Diagram: PortsDiagram },
    ]
  },
  {
    id: 'nat_pat',
    title: 'NAT & PAT',
    description: 'Lerne, wie Network Address Translation private in öffentliche IP-Adressen umwandelt.',
    category: 'Netzwerk',
    Icon: NatIcon,
    contentBlocks: [
        { type: 'heading', text: 'Network Address Translation (NAT)' },
        { type: 'paragraph', text: 'NAT übersetzt IP-Adressen und wurde primär entwickelt, um den Mangel an öffentlichen IPv4-Adressen zu beheben. Es ermöglicht Geräten in einem privaten Netzwerk (definiert in RFC 1918, z.B. 192.168.x.x), mit dem Internet zu kommunizieren, obwohl sie keine öffentliche IP-Adresse haben. Man unterscheidet statisches NAT (1:1-Mapping einer privaten auf eine öffentliche IP, oft für Server) und dynamisches NAT (mehrere private IPs teilen sich einen Pool öffentlicher IPs).' },
        { type: 'diagram', Diagram: NatDiagram },
        { type: 'heading', text: 'Port Address Translation (PAT)' },
        { type: 'paragraph', text: 'PAT, auch NAT Overload genannt, ist die bei weitem häufigste Form von NAT. Es ermöglicht Tausenden von Geräten im lokalen Netzwerk, sich eine einzige öffentliche IP-Adresse zu teilen. Der Router führt eine Translationstabelle, in der er die private IP-Adresse und den Quell-Port (z.B. 192.168.1.10:51000) einer ausgehenden Verbindung einer eindeutigen, zufälligen Portnummer auf seiner öffentlichen IP-Adresse (z.B. 80.10.20.30:62001) zuordnet. Diese Zuordnung ermöglicht es, die Antwortpakete aus dem Internet wieder dem richtigen Gerät im internen Netz zuzuordnen.' },
        { type: 'diagram', Diagram: NatPatDiagram },
    ]
  },
  {
    id: 'dhcp',
    title: 'DHCP',
    description: 'Der DORA-Prozess: Wie Clients dynamisch IP-Konfigurationen von einem Server erhalten.',
    category: 'Netzwerk',
    Icon: DhcpIcon,
    contentBlocks: [
        { type: 'heading', text: 'Dynamic Host Configuration Protocol' },
        { type: 'paragraph', text: 'DHCP automatisiert die Zuweisung von IP-Konfigurationen an Clients. Dies vereinfacht die Netzwerkadministration erheblich, da IP-Adressen, Subnetzmasken, Default Gateways und DNS-Server nicht manuell konfiguriert werden müssen. Der Prozess basiert auf einem Vier-Wege-Handshake namens DORA:\n- **Discover:** Client sendet einen Broadcast, um einen DHCP-Server zu finden.\n- **Offer:** Ein oder mehrere Server antworten mit einem Unicast und bieten eine IP-Konfiguration an.\n- **Request:** Client wählt ein Angebot aus und sendet einen Broadcast, um seine Wahl allen Servern mitzuteilen.\n- **Acknowledge:** Der ausgewählte Server bestätigt die Zuweisung und die Lease Time.' },
        { type: 'diagram', Diagram: DhcpDiagram },
        { type: 'heading', text: 'DHCP-Relay und Sicherheit' },
        { type: 'paragraph', text: 'Da die initialen DHCP-Nachrichten Broadcasts sind, funktionieren sie nur innerhalb eines Subnetzes. In größeren Netzwerken werden DHCP-Relay-Agents (oft auf Routern) konfiguriert. Diese fangen die Client-Broadcasts ab und leiten sie als Unicast an einen zentralen DHCP-Server in einem anderen Subnetz weiter. DHCP ist anfällig für Angriffe wie DHCP-Spoofing (ein Angreifer gibt sich als DHCP-Server aus). Ein Schutzmechanismus ist DHCP Snooping auf Switches, der nur DHCP-Offers von vertrauenswürdigen Ports erlaubt.' },
    ]
  },
  {
    id: 'wireshark',
    title: 'Wireshark Grundlagen',
    description: 'Lerne die Grundlagen des Netzwerk-Sniffers Wireshark, um Datenverkehr zu analysieren.',
    category: 'Netzwerk',
    Icon: WiresharkIcon,
    contentBlocks: [
        { type: 'heading', text: 'Was ist Wireshark?' },
        { type: 'paragraph', text: 'Wireshark ist der weltweit führende Netzwerkprotokollanalysator ("Sniffer"). Er ermöglicht es, den Datenverkehr in einem Netzwerk in Echtzeit mitzulesen, zu analysieren und zu filtern. Er ist ein unverzichtbares Werkzeug für die Fehlersuche, die Analyse von Sicherheitsproblemen und das Verständnis von Netzwerkprotokollen. Wireshark dekodiert die Rohdaten von hunderten verschiedenen Protokollen und stellt sie in einem lesbaren Format dar.' },
        { type: 'diagram', Diagram: WiresharkDiagram },
        { type: 'heading', text: 'Capture- vs. Display-Filter' },
        { type: 'paragraph', text: 'Ein entscheidendes Konzept in Wireshark ist der Unterschied zwischen Capture- und Display-Filtern. \n- **Capture-Filter** (z.B. `host 1.1.1.1`) werden *vor* dem Start der Aufzeichnung gesetzt und sorgen dafür, dass nur der definierte Verkehr erfasst wird. Dies spart Speicherplatz und Rechenleistung bei hohem Verkehrsaufkommen.\n- **Display-Filter** (z.B. `ip.addr == 1.1.1.1`) werden *nach* der Aufzeichnung angewendet, um die bereits erfassten Pakete zu durchsuchen und nur die relevanten anzuzeigen. Dies ist flexibler für die Analyse.' },
        { type: 'heading', text: 'Praktische Analyse' },
        { type: 'paragraph', text: 'Eine häufige Anwendung ist die Analyse des TCP-Drei-Wege-Handshakes. Im Display-Filter kann man mit `tcp.flags.syn == 1 && tcp.flags.ack == 0` nach dem ersten Paket suchen. Mit einem Rechtsklick auf ein Paket und der Auswahl von "Follow > TCP Stream" kann man die gesamte Nutzlast einer TCP-Verbindung im Klartext sehen (wenn sie unverschlüsselt ist). Die Farbcodierung hilft, verschiedene Protokolltypen oder Fehler schnell zu identifizieren.' },
    ]
  },
  // Sicherheit
  {
    id: 'cia',
    title: 'CIA-Prinzip',
    description: 'Die drei Grundpfeiler der Informationssicherheit: Vertraulichkeit, Integrität und Verfügbarkeit.',
    category: 'Sicherheit',
    Icon: CiaIcon,
    contentBlocks: [
        { type: 'heading', text: 'Die Schutzziele der Informationssicherheit' },
        { type: 'paragraph', text: 'Das CIA-Prinzip (Confidentiality, Integrity, Availability) definiert die drei fundamentalen Schutzziele, die das Fundament der Informationssicherheit bilden.\n- **Vertraulichkeit (Confidentiality):** Stellt sicher, dass nur autorisierte Personen, Entitäten oder Prozesse auf sensible Daten zugreifen können. Die wichtigste technische Maßnahme ist die Verschlüsselung (z.B. mit AES).\n- **Integrität (Integrity):** Gewährleistet, dass Daten vollständig, korrekt und unverändert sind. Sie schützt vor unbefugter Manipulation. Dies wird oft durch kryptographische Hash-Funktionen (z.B. SHA-256) und digitale Signaturen sichergestellt.\n- **Verfügbarkeit (Availability):** Garantiert, dass Systeme, Dienste und Daten für autorisierte Benutzer bei Bedarf zugänglich und funktionsfähig sind. Maßnahmen hierfür sind Redundanz (z.B. RAID, Failover-Cluster) und Schutz vor DDoS-Angriffen.' },
        { type: 'diagram', Diagram: CiaDiagram },
    ]
  },
  {
    id: 'encryption',
    title: 'Verschlüsselung',
    description: 'Unterschiede zwischen symmetrischer, asymmetrischer und hybrider Verschlüsselung.',
    category: 'Sicherheit',
    Icon: LockIcon,
    contentBlocks: [
        { type: 'heading', text: 'Symmetrische Verschlüsselung' },
        { type: 'paragraph', text: 'Bei der symmetrischen Verschlüsselung wird derselbe geheime Schlüssel zum Ver- und Entschlüsseln von Daten verwendet. Sie ist sehr schnell und eignet sich für große Datenmengen (z.B. Festplattenverschlüsselung). Das Hauptproblem ist der sichere Austausch des Schlüssels zwischen den Kommunikationspartnern. Gängige Algorithmen sind AES (Advanced Encryption Standard) und ChaCha20.' },
        { type: 'diagram', Diagram: SymmetricEncryptionDiagram },
        { type: 'heading', text: 'Asymmetrische Verschlüsselung' },
        { type: 'paragraph', text: 'Die asymmetrische Verschlüsselung (Public-Key-Kryptographie) verwendet ein mathematisch verbundenes Schlüsselpaar: einen öffentlichen Schlüssel zum Verschlüsseln und einen privaten Schlüssel zum Entschlüsseln. Der öffentliche Schlüssel kann frei verteilt werden, während der private geheim bleiben muss. Dies löst das Problem des Schlüsselaustauschs, ist aber rechenintensiv und langsam. Bekannte Algorithmen sind RSA und ECC. Es wird auch für digitale Signaturen verwendet, bei denen Daten mit dem privaten Schlüssel signiert und mit dem öffentlichen verifiziert werden.' },
        { type: 'diagram', Diagram: AsymmetricEncryptionDiagram },
        { type: 'heading', text: 'Hybride Verschlüsselung' },
        { type: 'paragraph', text: 'Die hybride Verschlüsselung kombiniert das Beste aus beiden Welten für die sichere Kommunikation. Sie nutzt die langsame asymmetrische Methode, um einen schnellen, symmetrischen Sitzungsschlüssel ("Session Key") sicher auszutauschen. Dieser einmalige Schlüssel wird dann für die eigentliche, performante Datenübertragung verwendet. TLS/SSL, das Protokoll hinter HTTPS, ist ein klassisches Beispiel für diesen Ansatz und sorgt für sicheres Surfen im Web.' },
        { type: 'diagram', Diagram: HybridEncryptionDiagram },
    ]
  },
  {
    id: 'tls',
    title: 'TLS Handshake',
    description: 'Wie eine sichere Verbindung zwischen Client und Server aufgebaut wird.',
    category: 'Sicherheit',
    Icon: TlsIcon,
    contentBlocks: [
        { type: 'heading', text: 'Transport Layer Security (TLS)' },
        { type: 'paragraph', text: 'TLS ist das Standardprotokoll zur Absicherung der Kommunikation im Internet (z.B. bei HTTPS, SMTPS). Der TLS-Handshake ist der Prozess, bei dem sich Client und Server auf die Verschlüsselungsparameter (Cipher Suite) einigen, der Server sich über ein digitales Zertifikat authentifiziert und ein gemeinsamer geheimer Sitzungsschlüssel generiert wird. Er schützt vor Abhören (Man-in-the-Middle) und Manipulation der Daten. Der Handshake stellt Vertraulichkeit, Integrität und Authentizität der Verbindung sicher, bevor die eigentlichen Anwendungsdaten fließen.' },
        { type: 'diagram', Diagram: TlsHandshakeDiagram },
    ]
  },
  {
    id: 'hashing',
    title: 'Hashing',
    description: 'Die Rolle von Hash-Funktionen bei der Überprüfung der Datenintegrität und Speicherung von Passwörtern.',
    category: 'Sicherheit',
    Icon: HashingIcon,
    contentBlocks: [
        { type: 'heading', text: 'Was ist ein Hash?' },
        { type: 'paragraph', text: 'Eine kryptographische Hash-Funktion ist ein Algorithmus, der eine beliebige Menge an Eingabedaten in eine Zeichenkette fester Länge (den Hash-Wert oder "Fingerabdruck") umwandelt. Der Prozess ist deterministisch (gleiche Eingabe erzeugt immer den gleichen Hash), extrem schnell und eine Einwegfunktion (praktisch unumkehrbar). Selbst kleinste Änderungen an der Eingabe führen zu einem völlig anderen Hash (Lawineneffekt). Gängige Algorithmen sind SHA-256 und SHA-3.' },
        { type: 'diagram', Diagram: HashingDiagram },
        { type: 'heading', text: 'Anwendungen: Integrität und Passwörter' },
        { type: 'paragraph', text: 'Hashing wird primär für zwei Zwecke genutzt:\n1.  **Datenintegrität:** Man vergleicht den Hash einer heruntergeladenen Datei mit dem vom Anbieter bereitgestellten Original-Hash. Stimmen sie überein, wurde die Datei nicht verändert.\n2.  **Passwort-Speicherung:** Man speichert niemals Passwörter im Klartext, sondern nur deren Hash-Werte. Um dies gegen Rainbow-Table-Angriffe zu schützen, wird vor dem Hashen ein zufälliger "Salt"-Wert an das Passwort angehängt. Moderne Verfahren wie bcrypt oder Argon2 nutzen zusätzlich "Key Stretching", um den Hash-Prozess künstlich zu verlangsamen und Brute-Force-Angriffe zu erschweren.' },
    ]
  },
    {
    id: 'certificates',
    title: 'Zertifikate & PKI',
    description: 'Die Rolle von digitalen Zertifikaten und Public Key Infrastructure bei der Authentifizierung.',
    category: 'Sicherheit',
    Icon: CertificateIcon,
    contentBlocks: [
        { type: 'heading', text: 'Digitale Zertifikate' },
        { type: 'paragraph', text: 'Ein digitales Zertifikat (nach X.509-Standard) ist eine digitale Urkunde, die einen öffentlichen Schlüssel an eine Identität (z.B. eine Domain wie "google.de" oder eine E-Mail-Adresse) bindet. Es wird von einer vertrauenswürdigen dritten Stelle, einer Certificate Authority (CA), digital signiert. Dies ermöglicht es einem Client (z.B. Ihrem Browser), die Authentizität eines Servers zu überprüfen und sicherzustellen, dass man nicht mit einem Betrüger kommuniziert.' },
        { type: 'diagram', Diagram: CertificateDiagram },
        { type: 'heading', text: 'Public Key Infrastructure (PKI)' },
        { type: 'paragraph', text: 'Die PKI ist das gesamte System aus Hardware, Software, Personen, Richtlinien und Prozessen, das zur Erstellung, Verwaltung, Verteilung und Widerrufung von digitalen Zertifikaten erforderlich ist. Das Vertrauen basiert auf einer Hierarchie ("Chain of Trust"), an deren Spitze eine Root-CA steht. Die Zertifikate dieser Root-CAs sind in den Betriebssystemen und Browsern vorinstalliert ("Trust Store"). Wird ein Zertifikat kompromittiert, kann es über Certificate Revocation Lists (CRLs) oder das Online Certificate Status Protocol (OCSP) für ungültig erklärt werden.' },
    ]
  },
  {
    id: 'mitm',
    title: 'Man-in-the-Middle',
    description: 'Wie Angreifer die Kommunikation zwischen zwei Parteien abhören und manipulieren.',
    category: 'Sicherheit',
    Icon: MitMIcon,
    contentBlocks: [
        { type: 'heading', text: 'Der Angriff in der Mitte' },
        { type: 'paragraph', text: 'Bei einem Man-in-the-Middle (MitM)-Angriff schaltet sich ein Angreifer unbemerkt zwischen zwei Kommunikationspartner, z.B. einen Client und einen Webserver. Der Angreifer kann den gesamten Datenverkehr mitlesen und sogar in Echtzeit manipulieren. Im lokalen Netzwerk wird dies oft durch ARP-Spoofing realisiert, bei dem der Angreifer den anderen Geräten falsche MAC-Adressen für das Gateway oder andere Clients mitteilt. Eine korrekte TLS/SSL-Implementierung mit strenger Zertifikatsprüfung schützt effektiv vor solchen Angriffen, da der Angreifer kein gültiges Zertifikat für die Zieldomain besitzt und der Browser eine Warnung anzeigt.' },
        { type: 'diagram', Diagram: MitmDiagram },
    ]
  },
  {
    id: 'phishing',
    title: 'Phishing',
    description: 'Die Taktiken hinter Phishing-Angriffen und wie man sie erkennt.',
    category: 'Sicherheit',
    Icon: PhishingIcon,
    contentBlocks: [
        { type: 'heading', text: 'Social Engineering per E-Mail' },
        { type: 'paragraph', text: 'Phishing ist eine Form des Social Engineering, bei der Angreifer versuchen, über gefälschte E-Mails, Nachrichten oder Webseiten an sensible Daten wie Passwörter oder Kreditkartennummern zu gelangen. Sie geben sich als vertrauenswürdige Institutionen (Bank, IT-Abteilung) aus und erzeugen durch Dringlichkeit ("Ihr Konto wird gesperrt!"), Neugier oder Angst Druck beim Opfer. Wichtige Erkennungsmerkmale sind eine unpersönliche Anrede, Rechtschreibfehler, eine verdächtige Absenderadresse und Links, die beim Darüberfahren mit der Maus eine andere URL anzeigen als den angezeigten Text. Eine gezielte Form, die sich gegen bestimmte Personen richtet, nennt sich Spear-Phishing.' },
        { type: 'diagram', Diagram: PhishingDiagram },
    ]
  },
  {
    id: 'sql_injection',
    title: 'SQL Injection',
    description: 'Eine der häufigsten Web-Schwachstellen und wie sie funktioniert.',
    category: 'Sicherheit',
    Icon: SqlIcon,
    contentBlocks: [
        { type: 'heading', text: 'Datenbanken manipulieren' },
        { type: 'paragraph', text: 'Bei einer SQL Injection schleust ein Angreifer bösartigen SQL-Code über eine Benutzereingabe (z.B. ein Login-Formular oder eine URL) in eine serverseitige Datenbankabfrage ein. Wenn die Anwendung die Eingabe nicht ordnungsgemäß validiert oder bereinigt ("sanitized"), kann der Angreifer die Logik der Abfrage manipulieren. Ein klassisches Beispiel ist die Eingabe von `\' OR 1=1 --` in einem Passwortfeld, was die WHERE-Klausel der Abfrage zu `WHERE password = \'\' OR 1=1` ändert und somit immer wahr ist, was eine Authentifizierung umgeht.' },
        { type: 'diagram', Diagram: SqlInjectionDiagram },
        { type: 'heading', text: 'Gegenmaßnahmen' },
        { type: 'paragraph', text: 'Der effektivste Schutz gegen SQL Injection ist die konsequente Verwendung von Prepared Statements (parametrisierten Abfragen). Dabei wird die SQL-Abfrage als Vorlage mit Platzhaltern an die Datenbank gesendet und die Benutzereingaben werden separat als Parameter übergeben. Die Datenbank behandelt die Eingaben somit immer als reine Daten und niemals als ausführbaren SQL-Code, wodurch die Injektion von Befehlen unmöglich wird. Input-Validierung und das Prinzip der geringsten Rechte für den Datenbankbenutzer sind weitere wichtige Schutzschichten.' },
    ]
  },
  {
    id: 'ddos',
    title: 'DDoS-Angriffe',
    description: 'Wie Distributed Denial-of-Service-Angriffe Dienste durch Überlastung lahmlegen.',
    category: 'Sicherheit',
    Icon: DdosIcon,
    contentBlocks: [
        { type: 'heading', text: 'Angriff durch die Masse' },
        { type: 'paragraph', text: 'Bei einem Distributed Denial-of-Service (DDoS)-Angriff wird ein Zielsystem (z.B. ein Webserver) mit einer massiven Anzahl von Anfragen von vielen verschiedenen, oft gekaperten Rechnern (einem Botnet) bombardiert. Ziel ist es, die Ressourcen des Servers (Bandbreite, CPU, Speicher) oder der Netzwerkinfrastruktur zu überlasten und ihn so für legitime Benutzer unerreichbar zu machen. Man unterscheidet zwischen volumetrischen Angriffen (Überlastung der Bandbreite), Protokoll-Angriffen (Ausnutzung von Schwächen in Protokollen wie TCP, z.B. SYN-Floods) und Anwendungs-Angriffen (Überlastung einer Anwendung, z.B. HTTP-Floods).' },
        { type: 'diagram', Diagram: DdosDiagram },
    ]
  },
  {
    id: 'ransomware',
    title: 'Ransomware',
    description: 'Die Funktionsweise von Erpressungstrojanern und Schutzmaßnahmen.',
    category: 'Sicherheit',
    Icon: RansomwareIcon,
    contentBlocks: [
        { type: 'heading', text: 'Verschlüsselung als Waffe' },
        { type: 'paragraph', text: 'Ransomware ist eine Schadsoftware, die nach der Infiltration eines Systems (oft durch Phishing oder Sicherheitslücken) die Dateien auf dem Computer und verbundenen Netzwerklaufwerken mit starker Kryptographie verschlüsselt. Die Angreifer fordern dann ein Lösegeld (Ransom), meist in Kryptowährung, für die Bereitstellung des Entschlüsselungsschlüssels. Eine Zahlung ist keine Garantie für die Wiederherstellung. Der wichtigste Schutz ist eine robuste Backup-Strategie, idealerweise nach der 3-2-1-Regel (3 Kopien, 2 verschiedene Medien, 1 offline oder extern), kombiniert mit Security-Awareness-Trainings und schnellem Einspielen von Sicherheitsupdates.' },
        { type: 'diagram', Diagram: RansomwareDiagram },
    ]
  },
  {
    id: 'firewalls',
    title: 'Firewalls & ACLs',
    description: 'Grundlagen der Paketfilterung und die Logik von Access Control Lists.',
    category: 'Sicherheit',
    Icon: FirewallIcon,
    contentBlocks: [
        { type: 'heading', text: 'Das Prinzip einer Firewall' },
        { type: 'paragraph', text: 'Eine Firewall ist ein Sicherheitssystem, das den ein- und ausgehenden Netzwerkverkehr zwischen verschiedenen Netzwerkzonen (z.B. internes LAN und Internet) überwacht und steuert. Ihre Hauptaufgabe ist es, unerwünschten Verkehr zu blockieren, während legitimer Verkehr erlaubt wird, basierend auf einem vordefinierten Satz von Sicherheitsregeln.' },
        { type: 'heading', text: 'Firewall-Regeln (Access Control Lists)' },
        { type: 'paragraph', text: 'Firewalls arbeiten mit Access Control Lists (ACLs). Jede Regel definiert, ob ein Paket basierend auf seinen Eigenschaften erlaubt ("permit") oder verworfen ("deny") werden soll. Die Kriterien sind typischerweise Quell-IP, Ziel-IP, Protokoll (TCP/UDP) und Quell-/Ziel-Port. Die Regeln werden von oben nach unten abgearbeitet ("Top-Down"). Die erste passende Regel entscheidet, und die Verarbeitung stoppt. Am Ende jeder ACL steht eine unsichtbare "Implicit Deny"-Regel, die alles verwirft, was nicht explizit erlaubt wurde. Daher lautet das Sicherheitsprinzip: Erlaube nur, was explizit benötigt wird.' },
        { type: 'diagram', Diagram: FirewallRulesDiagram },
        { type: 'heading', text: 'Stateless vs. Stateful Inspection' },
        { type: 'paragraph', text: 'Eine Stateless Firewall (einfacher Paketfilter) prüft jedes Datenpaket isoliert. Sie weiß nichts über den Zustand von Verbindungen. Eine Stateful Firewall merkt sich den Zustand aktiver Verbindungen in einer Zustandstabelle. Wenn ein Client eine Verbindung nach außen aufbaut (z.B. zu einem Webserver), merkt sich die Firewall dies. Die Antwortpakete vom Server werden dann automatisch erlaubt, da sie zu einer bestehenden, legitimen Verbindung gehören, auch wenn es keine explizite Regel für eingehenden Verkehr auf diesem Port gibt. Dies bietet deutlich höhere Sicherheit und ist heute der Standard.' },
        { type: 'diagram', Diagram: StatefulStatelessDiagram },
    ]
  },
  {
    id: 'toms',
    title: 'TOMs',
    description: 'Technische und organisatorische Maßnahmen im Kontext des Datenschutzes (DSGVO).',
    category: 'Sicherheit',
    Icon: TomsIcon,
    contentBlocks: [
        { type: 'heading', text: 'Schutz von personenbezogenen Daten' },
        { type: 'paragraph', text: 'Nach Art. 32 der Datenschutz-Grundverordnung (DSGVO) sind Unternehmen verpflichtet, geeignete technische und organisatorische Maßnahmen (TOMs) zu ergreifen, um ein dem Risiko angemessenes Schutzniveau für die Verarbeitung personenbezogener Daten zu gewährleisten. Ziel ist es, die Schutzziele der Vertraulichkeit, Integrität und Verfügbarkeit (CIA) für diese Daten sicherzustellen und die Rechte und Freiheiten der betroffenen Personen zu schützen.' },
        { type: 'diagram', Diagram: TomsDiagram },
        { type: 'heading', text: 'Beispiele für TOMs' },
        { type: 'paragraph', text: 'Technische Maßnahmen sind konkrete technologische Lösungen, z.B. Firewalls, Verschlüsselung von Festplatten und E-Mails, Antivirus-Software, regelmäßige Backups, Zugriffskontrollsysteme und die Pseudonymisierung von Daten.\nOrganisatorische Maßnahmen betreffen Prozesse und Verhaltensweisen, z.B. die Erstellung von Datenschutzrichtlinien, die Durchführung von Mitarbeiterschulungen, die Vergabe von Berechtigungen nach dem Need-to-know-Prinzip (geringstmögliche Rechte), die Regelung des physischen Zutritts zu Serverräumen (Zutrittskontrolle) und die Etablierung eines Prozesses zur Meldung von Datenschutzvorfällen.' },
    ]
  },
    {
    id: 'access_control',
    title: 'Zugriffskontrolle',
    description: 'Modelle wie RBAC zur Steuerung des Zugriffs auf Ressourcen.',
    category: 'Sicherheit',
    Icon: AuthIcon,
    contentBlocks: [
        { type: 'heading', text: 'Wer darf was?' },
        { type: 'paragraph', text: 'Zugriffskontrolle ist der Prozess, der sicherstellt, dass Benutzer nur auf die Ressourcen zugreifen und nur die Aktionen durchführen können, für die sie autorisiert sind. Dies folgt auf eine erfolgreiche Authentifizierung (Nachweis der Identität, z.B. per Passwort). Ein zentrales Prinzip ist das "Principle of Least Privilege" (Prinzip der geringsten Rechte), wonach jeder Benutzer nur die minimalen Rechte erhalten sollte, die er zur Erfüllung seiner Aufgaben benötigt, um den potenziellen Schaden bei einer Kompromittierung des Kontos zu minimieren.' },
        { type: 'heading', text: 'Rollenbasierte Zugriffskontrolle (RBAC)' },
        { type: 'paragraph', text: 'RBAC ist das heute gängigste und skalierbarste Modell. Statt Berechtigungen direkt an einzelne Benutzer zu vergeben (was bei vielen Benutzern unübersichtlich wird), werden sie an Rollen (z.B. "Buchhaltung", "Admin", "Praktikant") gebunden. Benutzer werden dann Mitglied dieser Rollen und erben deren Berechtigungen. Dies vereinfacht die Verwaltung erheblich: Bei einem neuen Mitarbeiter weist man ihm einfach die passende Rolle zu. Verändern sich die Aufgaben einer Abteilung, passt man nur die Berechtigungen der Rolle an, und alle zugehörigen Benutzer sind sofort aktualisiert.' },
        { type: 'diagram', Diagram: RbacDiagram },
    ]
  },
  // Betriebssysteme
  {
    id: 'linux_permissions',
    title: 'Linux-Berechtigungen',
    description: 'Verstehe das rwx-Berechtigungssystem für Benutzer, Gruppen und andere.',
    category: 'Betriebssysteme',
    Icon: LinuxIcon,
    contentBlocks: [
        { type: 'heading', text: 'Lesen, Schreiben, Ausführen' },
        { type: 'paragraph', text: 'In Linux hat jede Datei und jedes Verzeichnis Berechtigungen für drei Kategorien: den Eigentümer (User), die zugehörige Gruppe (Group) und alle anderen (Others). Für jede Kategorie können die Rechte zum Lesen (r), Schreiben (w) und Ausführen (x) gesetzt werden. Die Bedeutung variiert: Bei einer Datei bedeutet `x` Ausführbarkeit (für Skripte/Programme), bei einem Verzeichnis bedeutet `x`, dass man in das Verzeichnis wechseln darf (`cd`). Mit `ls -l` werden die Rechte als Zeichenkette wie `-rwxr-xr--` angezeigt.' },
        { type: 'diagram', Diagram: LinuxPermissionsDiagram },
        { type: 'heading', text: 'Oktale Notation und Verwaltung' },
        { type: 'paragraph', text: 'Die Berechtigungen werden oft auch oktal (Basis 8) dargestellt. Dabei haben die Rechte folgende Werte: r=4, w=2, x=1. Die Rechte für eine Kategorie werden addiert. `rwx` ist also 4+2+1=7, `r-x` ist 4+0+1=5. Die Berechtigung `rwxr-x--x` entspricht also der Oktalzahl `751`. Mit dem Befehl `chmod 751 datei.sh` werden diese Rechte gesetzt. Der Eigentümer kann mit `chown` und die Gruppe mit `chgrp` geändert werden. Zusätzlich gibt es Sonderrechte wie das SUID-Bit, das es erlaubt, ein Programm mit den Rechten des Dateieigentümers auszuführen.' },
    ]
  },
  {
    id: 'active_directory',
    title: 'Active Directory',
    description: 'Grundlegende Konzepte von AD: Domänen, Forests, OUs und Objekte.',
    category: 'Betriebssysteme',
    Icon: ActiveDirectoryIcon,
    contentBlocks: [
        { type: 'heading', text: 'Zentrale Verwaltung in Windows-Netzwerken' },
        { type: 'paragraph', text: 'Active Directory (AD) ist der Verzeichnisdienst von Microsoft. Er ermöglicht die zentrale Authentifizierung (via Kerberos), Autorisierung und Verwaltung von Benutzern, Computern, Richtlinien und anderen Netzwerkressourcen auf den Domänencontrollern. Die Grundstruktur besteht aus Objekten (Benutzer, Drucker, Gruppen), die zur besseren Organisation in Organisational Units (OUs) gruppiert werden können, um beispielsweise Richtlinien gezielt anzuwenden.' },
        { type: 'diagram', Diagram: ActiveDirectoryDiagram },
        { type: 'heading', text: 'Struktur und Gruppenrichtlinien (GPOs)' },
        { type: 'paragraph', text: 'Eine Domäne ist eine Verwaltungsgrenze (z.B. firma.local). Mehrere Domänen mit einem gemeinsamen DNS-Namensraum bilden einen Baum. Mehrere Bäume, die sich nicht den gleichen Namensraum teilen, aber über Vertrauensstellungen verbunden sind, bilden eine Gesamtstruktur (Forest). Gruppenrichtlinien (Group Policies, GPOs) sind ein extrem mächtiges Werkzeug in AD. Sie ermöglichen es, Konfigurationen für Benutzer (z.B. Desktop-Hintergrund) und Computer (z.B. installierte Software, Firewall-Regeln) zentral zu steuern und durchzusetzen. Sie werden auf OUs, Domänen oder Standorte verknüpft.' },
    ]
  },
  {
    id: 'powershell',
    title: 'PowerShell-Grundlagen',
    description: 'Einführung in die objektorientierte Shell und die Macht der Pipeline.',
    category: 'Betriebssysteme',
    Icon: PowerShellIcon,
    contentBlocks: [
        { type: 'heading', text: 'Mehr als nur eine Shell' },
        { type: 'paragraph', text: 'PowerShell ist eine auf dem .NET-Framework basierende Kommandozeilen-Shell und Skriptsprache. Im Gegensatz zu textbasierten Shells wie der CMD oder Bash, die nur Textströme verarbeiten, arbeitet PowerShell mit strukturierten Objekten. Jedes Cmdlet (ausgesprochen "Command-let") gibt ein oder mehrere .NET-Objekte mit all ihren Eigenschaften (Properties) und Methoden aus, was eine vielseitige Weiterverarbeitung ermöglicht.' },
        { type: 'heading', text: 'Die Pipeline und die Verb-Nomen-Syntax' },
        { type: 'paragraph', text: 'Die Pipeline (|) ist das Kernkonzept: Anstatt nur Text weiterzureichen, werden ganze Objekte vom einem Cmdlet zum nächsten übergeben. So kann man die Ausgabe eines Befehls filtern, sortieren und bearbeiten, ohne komplexe Text-Parsing-Methoden anwenden zu müssen. Ein Beispiel: `Get-Service | Where-Object {$_.Status -eq "Running"} | Sort-Object -Property DisplayName`. Cmdlets folgen einer konsistenten `Verb-Nomen`-Syntax (z.B. `Get-Process`, `Stop-Service`), was das Auffinden und Erlernen von Befehlen stark vereinfacht.' },
        { type: 'diagram', Diagram: PowerShellPipelineDiagram },
    ]
  },
];


export const ACHIEVEMENTS_LIST: Achievement[] = [
    // Pass Achievements
    ...TOPICS.map(topic => ({
        id: `passed_${topic.id}`,
        title: `Bestanden: ${topic.title}`,
        description: `Du hast das Quiz zum Thema "${topic.title}" erfolgreich bestanden.`,
        Icon: topic.Icon,
    })),

    // Perfect Score Achievements
    ...TOPICS.map(topic => ({
        id: `perfect_${topic.id}`,
        title: `Perfekt: ${topic.title}`,
        description: `Makellose Leistung! 100% im Quiz "${topic.title}" erreicht.`,
        Icon: TrophyIcon,
    })),

    // Special Achievements
    {
        id: 'passed_all',
        title: 'Wissensmeister',
        description: 'Du hast alle verfügbaren Quiz-Themen mindestens einmal bestanden!',
        Icon: TrophyIcon,
    },
    {
        id: 'perfect_network_quiz',
        title: 'Netzwerk-Profi',
        description: 'Du hast ein Quiz aus der Kategorie "Netzwerk" mit 100% abgeschlossen.',
        Icon: NetworkIcon,
    },
    {
        id: 'perfect_security_quiz',
        title: 'Sicherheits-Experte',
        description: 'Du hast ein Quiz aus der Kategorie "Sicherheit" mit 100% abgeschlossen.',
        Icon: SecurityIcon,
    },
    {
        id: 'perfect_os_quiz',
        title: 'System-Guru',
        description: 'Du hast ein Quiz aus der Kategorie "Betriebssysteme" mit 100% abgeschlossen.',
        Icon: BrainIcon,
    },
];