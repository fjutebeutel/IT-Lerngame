import { Topic, Achievement } from './types';

// Icons
import SubnettingIcon from './components/icons/SubnettingIcon';
import VlanIcon from './components/icons/VlanIcon';
import TreeIcon from './components/icons/TreeIcon';
import RouterIcon from './components/icons/RouterIcon';
import PortsIcon from './components/icons/PortsIcon';
import NatIcon from './components/icons/NatIcon';
import DhcpIcon from './components/icons/DhcpIcon';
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
      { type: 'paragraph', text: 'Subnetting ist die Technik, ein großes IP-Netzwerk in kleinere, managebare Unternetze (Subnetze) aufzuteilen. Dies verbessert die Sicherheit durch Isolation, die Organisation durch Strukturierung und die Performance durch die Verkleinerung von Broadcast-Domänen. Ein zentrales Konzept dabei ist die Subnetzmaske, die durch ihre Länge (z.B. /24 oder 255.255.255.0) bestimmt, welcher Teil einer IP-Adresse das Netzwerk und welcher Teil den Host identifiziert.' },
      { type: 'diagram', Diagram: SubnettingDiagram },
      { type: 'heading', text: 'Binärumrechnung für IP-Adressen' },
      { type: 'paragraph', text: 'Um Subnetting zu verstehen, ist es essenziell, IP-Adressen von ihrer dezimalen in ihre binäre Darstellung umrechnen zu können. Jedes Oktett einer IPv4-Adresse entspricht 8 Bits. Die Umrechnung hilft dabei, die Netzwerk- und Host-Anteile genau zu bestimmen und zu verstehen, wie durch "Borgen" von Host-Bits neue Subnetz-Bits entstehen.' },
      { type: 'diagram', Diagram: BinaryConversionDiagram },
      { type: 'heading', text: 'Subnetting in IPv6' },
      { type: 'paragraph', text: 'IPv6-Subnetting folgt einer anderen Philosophie. Aufgrund des riesigen Adressraums ist das Ziel nicht das Sparen von Adressen, sondern eine logische und hierarchische Strukturierung. Der Standard sieht vor, dass Endkundennetze eine /64-Präfixlänge verwenden. Einem Unternehmen wird oft ein /48-Präfix zugewiesen, was 16 Bits für das Subnetting lässt und somit die Erstellung von 65.536 separaten /64-Subnetzen ermöglicht.'},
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
        { type: 'paragraph', text: 'Ein VLAN (Virtual Local Area Network) ermöglicht es, Geräte in einem physischen Netzwerk logisch so zu gruppieren, als ob sie sich in getrennten Netzwerken befänden. Dies geschieht auf Layer 2 des OSI-Modells und wird durch Switches realisiert. Jedes VLAN ist eine eigene Broadcast-Domäne. Die Kommunikation zwischen verschiedenen VLANs erfordert einen Router oder einen Layer-3-Switch (Inter-VLAN-Routing).' },
        { type: 'diagram', Diagram: VlanDiagram },
        { type: 'heading', text: 'Trunk- vs. Access-Ports' },
        { type: 'paragraph', text: 'Ein Access-Port ist einem einzelnen VLAN zugeordnet und verbindet Endgeräte. Ein Trunk-Port kann den Verkehr von mehreren VLANs gleichzeitig transportieren. Dies wird durch das Tagging-Protokoll IEEE 802.1Q realisiert, das jedem Frame eine VLAN-ID hinzufügt. Trunks werden typischerweise zur Verbindung von Switches untereinander verwendet.' },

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
        { type: 'paragraph', text: 'In Netzwerken mit redundanten Wegen zwischen Switches können ohne Schutzmechanismen Broadcast-Stürme und MAC-Tabellen-Instabilität auftreten. Das Spanning Tree Protocol (STP) löst dieses Problem, indem es eine schleifenfreie logische Topologie erstellt. Es wählt einen Root-Switch und blockiert dann redundante Ports, um Schleifen zu verhindern. Fällt ein aktiver Pfad aus, kann STP einen blockierten Port reaktivieren, um die Konnektivität aufrechtzuerhalten.' },
        { type: 'diagram', Diagram: StpDiagram },
        { type: 'heading', text: 'Port-Zustände' },
        { type: 'paragraph', text: 'STP-Ports durchlaufen mehrere Zustände: Blocking (blockiert), Listening (hört BPDUs), Learning (lernt MAC-Adressen) und Forwarding (leitet Daten weiter). Schnellere Varianten wie RSTP (Rapid STP) haben diesen Prozess optimiert, um die Konvergenzzeit erheblich zu verkürzen. Wichtige Schutzmechanismen wie BPDU Guard verhindern, dass nicht autorisierte Geräte am STP-Prozess teilnehmen.' },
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
        { type: 'paragraph', text: 'First Hop Redundancy Protocols (FHRPs) bieten Ausfallsicherheit für das Default Gateway in einem Netzwerk. Mehrere physische Router teilen sich eine virtuelle IP- und MAC-Adresse. Einer agiert als aktiver Router, während die anderen im Standby-Modus warten. Fällt der aktive Router aus, übernimmt einer der Standby-Router nahtlos seine Funktion, ohne dass die Clients ihre Konfiguration ändern müssen.' },
        { type: 'diagram', Diagram: FhrpDiagram },
        { type: 'heading', text: 'HSRP vs. VRRP' },
        { type: 'paragraph', text: 'Die gängigsten Protokolle sind HSRP (Hot Standby Router Protocol), ein Cisco-proprietärer Standard, und VRRP (Virtual Router Redundancy Protocol), ein offener IETF-Standard. Beide funktionieren nach einem ähnlichen Prinzip, unterscheiden sich aber in der Terminologie (z.B. Active/Standby bei HSRP vs. Master/Backup bei VRRP) und in den verwendeten Multicast-Adressen für ihre Hello-Nachrichten.' },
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
        { type: 'paragraph', text: 'Ports sind Endpunkte der Kommunikation in einem Betriebssystem. In Kombination mit einer IP-Adresse bilden sie einen "Socket", der eine spezifische Verbindung zu einem bestimmten Dienst auf einem Host eindeutig identifiziert. Standardports (Well-known Ports) sind von 0 bis 1023 für gängige Dienste reserviert. TCP ist verbindungsorientiert und zuverlässig, während UDP verbindungslos und schneller ist.' },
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
        { type: 'paragraph', text: 'NAT ist eine Methode, um den Adressraum privater Netzwerke (definiert in RFC 1918, z.B. 192.168.x.x) auf eine oder mehrere öffentliche IP-Adressen abzubilden. Dies war entscheidend für die Einsparung der knappen öffentlichen IPv4-Adressen und erhöht die Sicherheit, da interne Hosts nicht direkt aus dem Internet erreichbar sind.' },
        { type: 'heading', text: 'Port Address Translation (PAT)' },
        { type: 'paragraph', text: 'PAT, auch NAT Overload genannt, ist die bei weitem häufigste Form von NAT. Es ermöglicht Tausenden von Geräten im lokalen Netzwerk, sich eine einzige öffentliche IP-Adresse zu teilen. Der Router führt eine Translationstabelle, in der er die private IP-Adresse und den Quell-Port einer ausgehenden Verbindung einer eindeutigen, zufälligen Portnummer auf seiner öffentlichen IP-Adresse zuordnet.' },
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
        { type: 'paragraph', text: 'DHCP automatisiert die Zuweisung von IP-Adressen, Subnetzmasken, Default Gateways und DNS-Servern an Clients. Dies vereinfacht die Netzwerkadministration erheblich. Der Prozess basiert auf einem Vier-Wege-Handshake namens DORA: Discover (Client-Broadcast), Offer (Server-Unicast), Request (Client-Broadcast), Acknowledge (Server-Unicast).' },
        { type: 'diagram', Diagram: DhcpDiagram },
        { type: 'heading', text: 'Sicherheit und Erweiterungen' },
        { type: 'paragraph', text: 'Da die initialen DHCP-Nachrichten Broadcasts sind, sind sie anfällig für Angriffe wie DHCP-Spoofing. Ein Schutzmechanismus ist DHCP Snooping auf Switches, der nur DHCP-Offers von vertrauenswürdigen Ports erlaubt. In größeren Netzwerken werden oft DHCP-Relay-Agents auf Routern konfiguriert, um DHCP-Anfragen über Subnetzgrenzen hinweg an einen zentralen DHCP-Server weiterzuleiten.' },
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
        { type: 'paragraph', text: 'Das CIA-Prinzip (Confidentiality, Integrity, Availability) definiert die drei wichtigsten Schutzziele. Vertraulichkeit (Confidentiality) stellt sicher, dass nur autorisierte Personen auf Daten zugreifen können (z.B. durch Verschlüsselung). Integrität (Integrity) gewährleistet, dass Daten korrekt und unverändert sind (z.B. durch Hashing). Verfügbarkeit (Availability) garantiert, dass Systeme und Daten bei Bedarf zugänglich sind (z.B. durch Redundanz).' },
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
        { type: 'paragraph', text: 'Bei der symmetrischen Verschlüsselung wird derselbe geheime Schlüssel zum Ver- und Entschlüsseln von Daten verwendet. Sie ist sehr schnell und eignet sich für große Datenmengen. Das Hauptproblem ist der sichere Austausch des Schlüssels. Gängige Algorithmen sind AES (Advanced Encryption Standard) und früher DES/3DES.' },
        { type: 'diagram', Diagram: SymmetricEncryptionDiagram },
        { type: 'heading', text: 'Asymmetrische Verschlüsselung' },
        { type: 'paragraph', text: 'Die asymmetrische Verschlüsselung (Public-Key-Kryptographie) verwendet ein mathematisch verbundenes Schlüsselpaar: einen öffentlichen Schlüssel zum Verschlüsseln und einen privaten Schlüssel zum Entschlüsseln. Dies löst das Problem des Schlüsselaustauschs, ist aber rechenintensiver. Bekannte Algorithmen sind RSA und ECC (Elliptic Curve Cryptography). Ein weiteres fundamentales Verfahren ist der Diffie-Hellman-Schlüsselaustausch, der es zwei Parteien ermöglicht, über einen unsicheren Kanal einen gemeinsamen geheimen Schlüssel zu vereinbaren, ohne diesen jemals direkt auszutauschen.' },
        { type: 'diagram', Diagram: AsymmetricEncryptionDiagram },
        { type: 'heading', text: 'Hybride Verschlüsselung' },
        { type: 'paragraph', text: 'Die hybride Verschlüsselung kombiniert das Beste aus beiden Welten. Sie nutzt die langsame asymmetrische Methode (oft unter Verwendung eines Diffie-Hellman-Schlüsselaustauschs oder RSA), um einen schnellen, symmetrischen Sitzungsschlüssel sicher auszutauschen. Dieser wird dann für die eigentliche, performante Datenübertragung verwendet. TLS/SSL, das Protokoll hinter HTTPS, ist ein klassisches Beispiel dafür.' },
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
        { type: 'paragraph', text: 'TLS ist das Standardprotokoll zur Absicherung der Kommunikation im Internet (z.B. bei HTTPS). Der TLS-Handshake ist der Prozess, bei dem sich Client und Server auf die Verschlüsselungsparameter (Cipher Suite) einigen, der Server sich über ein digitales Zertifikat authentifiziert und ein gemeinsamer geheimer Sitzungsschlüssel generiert wird. Er schützt vor Abhören (MitM) und Manipulation der Daten.' },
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
        { type: 'paragraph', text: 'Eine kryptographische Hash-Funktion wandelt eine beliebige Menge an Eingabedaten in eine Zeichenkette fester Länge (den Hash-Wert oder "Fingerabdruck") um. Der Prozess ist deterministisch (gleiche Eingabe erzeugt immer den gleichen Hash) und praktisch unumkehrbar. Selbst kleinste Änderungen an der Eingabe führen zu einem völlig anderen Hash. Gängige Algorithmen sind SHA-256 und SHA-3.' },
        { type: 'diagram', Diagram: HashingDiagram },
        { type: 'heading', text: 'Anwendungen' },
        { type: 'paragraph', text: 'Hashing wird primär für zwei Zwecke genutzt: 1. Überprüfung der Datenintegrität, indem man den Hash einer heruntergeladenen Datei mit dem Original-Hash vergleicht. 2. Sichere Speicherung von Passwörtern. Man speichert nur den Hash des Passworts. Um dies gegen Rainbow-Table-Angriffe zu schützen, wird vor dem Hashen ein zufälliger "Salt"-Wert an das Passwort angehängt. Moderne Verfahren wie bcrypt oder Argon2 sind speziell dafür entwickelt worden.' },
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
        { type: 'paragraph', text: 'Ein digitales Zertifikat (nach X.509-Standard) ist eine digitale Urkunde, die einen öffentlichen Schlüssel an eine Identität (z.B. eine Domain wie "google.de") bindet. Es wird von einer vertrauenswürdigen dritten Stelle, einer Certificate Authority (CA), digital signiert. Dies ermöglicht es einem Client (z.B. Ihrem Browser), die Authentizität eines Servers zu überprüfen und sicherzustellen, dass man nicht mit einem Betrüger kommuniziert.' },
        { type: 'diagram', Diagram: CertificateDiagram },
        { type: 'heading', text: 'Public Key Infrastructure (PKI)' },
        { type: 'paragraph', text: 'Die PKI ist das gesamte System aus Hardware, Software, Personen und Prozessen, das zur Erstellung, Verwaltung, Verteilung und Widerrufung von digitalen Zertifikaten erforderlich ist. Das Vertrauen basiert auf einer Hierarchie (Chain of Trust), an deren Spitze eine Root-CA steht, deren Zertifikate in den Betriebssystemen und Browsern vorinstalliert sind.' },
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
        { type: 'paragraph', text: 'Bei einem Man-in-the-Middle (MitM)-Angriff schaltet sich ein Angreifer unbemerkt zwischen zwei Kommunikationspartner, z.B. einen Client und einen Webserver. Der Angreifer kann den gesamten Datenverkehr mitlesen und sogar in Echtzeit manipulieren. Im lokalen Netzwerk wird dies oft durch ARP-Spoofing realisiert. Eine korrekte TLS/SSL-Implementierung mit strenger Zertifikatsprüfung schützt effektiv vor solchen Angriffen, da der Angreifer kein gültiges Zertifikat für die Zieldomain besitzt.' },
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
        { type: 'paragraph', text: 'Phishing ist eine Form des Social Engineering, bei der Angreifer versuchen, über gefälschte E-Mails, Nachrichten oder Webseiten an sensible Daten wie Passwörter oder Kreditkartennummern zu gelangen. Sie geben sich oft als vertrauenswürdige Institutionen (Bank, Paketdienst) aus und erzeugen durch Dringlichkeit, Neugier oder Angst Druck beim Opfer, auf einen Link zu klicken oder einen Anhang zu öffnen. Eine gezielte Form, die sich gegen bestimmte Personen oder Unternehmen richtet, nennt sich Spear-Phishing.' },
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
        { type: 'paragraph', text: 'Bei einer SQL Injection schleust ein Angreifer bösartigen SQL-Code über eine Benutzereingabe (z.B. ein Login-Formular oder eine URL) in eine serverseitige Datenbankabfrage ein. Wenn die Anwendung die Eingabe nicht ordnungsgemäß validiert oder bereinigt, kann der Angreifer die Logik der Abfrage manipulieren, um Daten auszulesen (z.B. alle Benutzer), zu ändern, zu löschen oder sogar Befehle auf dem Datenbanksystem auszuführen.' },
        { type: 'diagram', Diagram: SqlInjectionDiagram },
        { type: 'heading', text: 'Gegenmaßnahmen' },
        { type: 'paragraph', text: 'Der effektivste Schutz gegen SQL Injection ist die Verwendung von Prepared Statements (parametrisierten Abfragen). Dabei wird die SQL-Abfrage als Vorlage an die Datenbank gesendet und die Benutzereingaben werden separat als Parameter übergeben. Die Datenbank behandelt die Eingaben somit immer als Daten und niemals als ausführbaren Code, wodurch die Injektion unmöglich wird.' },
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
        { type: 'paragraph', text: 'Bei einem Distributed Denial-of-Service (DDoS)-Angriff wird ein Zielsystem (z.B. ein Webserver) mit einer massiven Anzahl von Anfragen von vielen verschiedenen, oft gekaperten Rechnern (einem Botnet) bombardiert. Ziel ist es, die Ressourcen des Servers (Bandbreite, CPU, Speicher) zu überlasten und ihn so für legitime Benutzer unerreichbar zu machen. Man unterscheidet zwischen volumetrischen Angriffen (Bandbreite), Protokoll-Angriffen (z.B. SYN-Floods) und Anwendungs-Angriffen (z.B. HTTP-Floods).' },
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
        { type: 'paragraph', text: 'Ransomware ist eine Schadsoftware, die die Dateien auf einem Computersystem oder im Netzwerk mit starker Kryptographie verschlüsselt und sie so unzugänglich macht. Die Angreifer fordern dann ein Lösegeld (Ransom), meist in Kryptowährung, für die Bereitstellung des Entschlüsselungsschlüssels. Eine Zahlung ist keine Garantie für die Wiederherstellung. Der wichtigste Schutz sind regelmäßige, nach der 3-2-1-Regel erstellte und offline/unveränderbar aufbewahrte Backups.' },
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
        { type: 'paragraph', text: 'Eine Firewall ist ein Sicherheitssystem, das den ein- und ausgehenden Netzwerkverkehr überwacht und steuert. Sie agiert als Barriere zwischen einem vertrauenswürdigen internen Netzwerk und einem nicht vertrauenswürdigen externen Netzwerk (wie dem Internet). Ihre Hauptaufgabe ist es, unerwünschten Verkehr zu blockieren, während legitimer Verkehr erlaubt wird.' },
        { type: 'heading', text: 'Firewall-Regeln (Access Control Lists)' },
        { type: 'paragraph', text: 'Firewalls arbeiten mit einem Satz von Regeln, oft Access Control List (ACL) genannt. Jede Regel definiert, ob ein Paket basierend auf seinen Eigenschaften erlaubt ("permit") oder verworfen ("deny") werden soll. Die wichtigsten Kriterien sind: Quell-IP, Ziel-IP, Protokoll (TCP, UDP, ICMP), Quell-Port und Ziel-Port. Die Regeln werden von oben nach unten abgearbeitet ("Top-Down"). Die erste passende Regel entscheidet, und die Verarbeitung stoppt. Am Ende jeder ACL steht eine unsichtbare "Implicit Deny"-Regel, die alles verwirft, was nicht explizit erlaubt wurde.' },
        { type: 'diagram', Diagram: FirewallRulesDiagram },
        { type: 'heading', text: 'Stateless vs. Stateful Inspection' },
        { type: 'paragraph', text: 'Eine Stateless Firewall (einfacher Paketfilter) prüft jedes Datenpaket isoliert anhand der ACLs. Sie weiß nichts über den Zustand von Verbindungen. Eine Stateful Firewall hingegen merkt sich den Zustand aktiver Verbindungen in einer Zustandstabelle. Sie kann so z.B. Antwortpakete für eine von innen initiierte Verbindung automatisch erlauben, auch wenn es keine explizite Regel dafür gibt. Dies bietet deutlich höhere Sicherheit und ist heute der Standard.' },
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
        { type: 'paragraph', text: 'Nach der Datenschutz-Grundverordnung (DSGVO) sind Unternehmen verpflichtet, geeignete technische und organisatorische Maßnahmen (TOMs) zu ergreifen, um die Sicherheit der Verarbeitung personenbezogener Daten zu gewährleisten. Ziel ist es, die CIA-Prinzipien für diese Daten sicherzustellen.' },
        { type: 'diagram', Diagram: TomsDiagram },
        { type: 'heading', text: 'Beispiele' },
        { type: 'paragraph', text: 'Technische Maßnahmen sind konkrete technologische Lösungen, z.B. Firewalls, Verschlüsselung von Festplatten, Antivirus-Software, regelmäßige Backups und Pseudonymisierung von Daten. Organisatorische Maßnahmen betreffen Prozesse und Verhaltensweisen, z.B. die Erstellung von Richtlinien, die Durchführung von Mitarbeiterschulungen, die Vergabe von Berechtigungen nach dem Need-to-know-Prinzip und die Regelung des physischen Zutritts zu Serverräumen.' },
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
        { type: 'paragraph', text: 'Zugriffskontrolle ist der Prozess, der sicherstellt, dass Benutzer nur auf die Ressourcen zugreifen können, für die sie autorisiert sind. Dies folgt auf eine erfolgreiche Authentifizierung (Nachweis der Identität). Ein zentrales Prinzip ist das "Principle of Least Privilege", wonach jeder Benutzer nur die minimalen Rechte erhalten sollte, die er zur Erfüllung seiner Aufgaben benötigt.' },
        { type: 'heading', text: 'Rollenbasierte Zugriffskontrolle (RBAC)' },
        { type: 'paragraph', text: 'RBAC ist das heute gängigste Modell. Statt Berechtigungen direkt an einzelne Benutzer zu vergeben (was unübersichtlich wird), werden sie an Rollen (z.B. "Buchhaltung", "Admin", "Leser") gebunden. Benutzer werden dann Mitglied dieser Rollen und erben deren Berechtigungen. Dies vereinfacht die Verwaltung, verbessert die Übersichtlichkeit und reduziert Fehler.' },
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
        { type: 'paragraph', text: 'In Linux werden Dateiberechtigungen für drei Kategorien vergeben: den Eigentümer (User), die zugehörige Gruppe (Group) und alle anderen (Others). Für jede Kategorie können die Rechte zum Lesen (r), Schreiben (w) und Ausführen (x) gesetzt werden. Mit dem Befehl `ls -l` werden sie als Zeichenkette wie `-rwxr-xr--` angezeigt.' },
        { type: 'diagram', Diagram: LinuxPermissionsDiagram },
        { type: 'heading', text: 'Oktale Notation' },
        { type: 'paragraph', text: 'Die Berechtigungen werden oft auch oktal (Basis 8) dargestellt. Dabei haben die Rechte folgende Werte: r=4, w=2, x=1. Die Rechte für eine Kategorie werden addiert. `rwx` ist also 4+2+1=7, `r-x` ist 4+0+1=5. Die Berechtigung `rwxr-x--x` entspricht also der Oktalzahl `751`. Mit dem Befehl `chmod 751 datei.sh` werden diese Rechte gesetzt. Der Eigentümer kann mit `chown` und die Gruppe mit `chgrp` geändert werden.' },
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
        { type: 'paragraph', text: 'Active Directory (AD) ist der Verzeichnisdienst von Microsoft. Er ermöglicht die zentrale Authentifizierung, Autorisierung und Verwaltung von Benutzern, Computern, Richtlinien und anderen Netzwerkressourcen. Die Grundstruktur besteht aus Objekten (Benutzer, Drucker), die zur besseren Organisation in Organisational Units (OUs) gruppiert werden.' },
        { type: 'diagram', Diagram: ActiveDirectoryDiagram },
        { type: 'heading', text: 'Struktur: Domänen, Bäume und Forests' },
        { type: 'paragraph', text: 'Eine Domäne ist eine Verwaltungsgrenze (z.B. firma.local). Mehrere Domänen mit einem gemeinsamen DNS-Namensraum bilden einen Baum. Mehrere Bäume, die sich nicht den gleichen Namensraum teilen, aber über Vertrauensstellungen verbunden sind, bilden eine Gesamtstruktur (Forest). Gruppenrichtlinien (Group Policies, GPOs) sind ein mächtiges Werkzeug in AD, um Konfigurationen für Benutzer und Computer zentral zu steuern.' },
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
        { type: 'paragraph', text: 'PowerShell ist eine auf dem .NET-Framework basierende Kommandozeilen-Shell und Skriptsprache. Im Gegensatz zu textbasierten Shells wie der CMD oder Bash, die nur Textströme verarbeiten, arbeitet PowerShell mit strukturierten Objekten. Jedes Cmdlet (ausgesprochen "Command-let") gibt ein oder mehrere .NET-Objekte aus.' },
        { type: 'heading', text: 'Die Pipeline und die Verb-Nomen-Syntax' },
        { type: 'paragraph', text: 'Die Pipeline (|) ist ein zentrales Konzept: Anstatt nur Text weiterzureichen, werden ganze Objekte mit all ihren Eigenschaften und Methoden vom einem Cmdlet zum nächsten übergeben. Dies ermöglicht eine extrem mächtige und flexible Verarbeitung. Cmdlets folgen einer konsistenten `Verb-Nomen`-Syntax (z.B. `Get-Process`, `Stop-Service`), was das Auffinden und Erlernen von Befehlen stark vereinfacht.' },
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