# Ubuntu - Demo med vDefend och Avi

Kör samma publika Avi-VIP i båda lägena. En DFW-regel på webb-VM:arna avgör om bara godkända klienter eller alla routbara källor får använda HTTP. Bytet ska kunna visas utan ny VM, ny VIP eller ändring av DNS.

## Labbtopologi

| Organisation | VPC | Beställning med Ubuntu - Demo |
| --- | --- | --- |
| A | Web | Två VM:ar. Välj **Web Server** som vDefend-roll och aktivera **Install Demo Web Server**. |
| A | Clients | Två separata beställningar av en VM med vDefend-rollen **Client**. Godkänn en av dem som administratör. |
| B | Observer | En VM med rollen **Client**. Använd även ett tenantkonto som enbart har åtkomst till B. |

Lägg VPC Web och VPC Clients i samma projekt i A så att du kan växla mellan **Isolated** och samma **Community** med VPC Connectivity Policies. Använd privata adresser när du visar routingisoleringen. Det publika VIP-testet mäter sedan webbåtkomst och kan ge ett annat resultat. Välj namespaceägda subnät om grupperna även använder namespace som villkor. [VPC Connectivity Policies](https://blogs.vmware.com/cloud-foundation/2026/05/15/vcf-networking-9-1-simpler-vpc-connectivity-control/) · [Gruppmedlemskap på delade subnät](https://knowledge.broadcom.com/external/article/448990/vm-connected-to-a-shared-subnet-is-missi.html)

## Välj nätverk för Ubuntu

Importera vRO-actionen `se.ts.supervisor/getVpcNetworkOptions` innan du synkar blueprinten och dess custom form. Actionen använder repots per-user VCFA-anslutning (`/TS/hosts`, attributet `perUserVcfaHostSid`). Användaren behöver kunna lista `Subnet` och `SubnetSet` i valt Supervisor-namespace via CCI.

Välj först **Namespace**, sedan **Network Access Mode** och **Virtual Machine Network**. Listan visar de Subnet och SubnetSet som exponeras i det valda namespacet. Ett VPC-subnät som skapats på organisationsnivå behöver vara tillgängligt i namespacet för att visas och kunna användas. **Private (within the VPC)** och **Private (Transit Gateway)** filtrerar på separata accesslägen. **Namespace default network** låter Supervisor välja standardnätet.

Andra CCI-blueprints kan använda samma action med `$dynamicEnum: /data/vro-actions/se.ts.supervisor/getVpcNetworkOptions?namespaceName={{namespace-name}}&accessMode={{network-access-mode}}`. Explicit val returneras som `Subnet/<name>` eller `SubnetSet/<name>` så att VM-manifestet kan ange både nätverkets typ och namn. Standardvalet returneras som `default`.

## Gruppmedlemskap och behörigheter

Skapa regiongrupper i organisation A för DFW-reglerna. Verifiera medlemslistorna innan du använder grupperna i regler. Mallen sätter den vanliga rollen. Använd ett konto med behörighet för protected labels för att sätta de två skyddade etiketterna på VM-objekten.

| Grupp | Matchning | Förväntade medlemmar |
| --- | --- | --- |
| Demo-Web-Role | `vcf.vdefend.security/demo-role=web` | Båda webb-VM:arna. Visar vad användaren kan ändra. |
| Demo-Managed-Web | `vcf.vdefend.security.protected/demo-web-scope=managed` | Båda webb-VM:arna, även om en vanlig rolltagg tas bort. |
| Demo-Approved-Clients | `vcf.vdefend.security/demo-role=client` **och** `vcf.vdefend.security.protected/demo-web-client=approved` | Endast den godkända klienten i A. Matcha båda villkoren på samma VM. |
| Demo-Avi-Monitors | Service Engines faktiska källadresser för poolens hälsokontroller | Endast källor för monitortrafik. |

Använd ett arbetslastkonto utan rätt att skriva protected labels eller ändra den styrande DFW-policyn i demonstrationen. Testa ändringen med det kontot och kontrollera medlemskapet igen med administratörskontot. [VCF Automation 9.1 och vDefend](https://blogs.vmware.com/security/2026/11/self-service-security-with-vdefend-and-vcf-automation.html)

## Avi och DFW före visningen

1. Kontrollera att Supervisor använder Avi för demo-VIP:en. För **webbens egen** Virtual Service ska Avi bevara klientens käll-IP till backend. Kontrollera även att klientflödet når VIP:en utan föregående SNAT och att backendens svar går tillbaka via Avi. Använd en separat profil för demo-VIP:en om den befintliga profilen delas med exempelvis Supervisor-API:t. [Avi preserve_client_ip](https://developer.broadcom.com/xapis/vmware-avi-load-balancer/latest/api/applicationprofile/uuid/get/) · [Symmetrisk returväg](https://knowledge.broadcom.com/external/article/443606/intermittent-login-timeout-during-kubect.html)
2. Ställ poolens aktiva HTTP-monitor på `GET /healthz` med `monitor_port=8081`. Webbrollen skapar den lyssnaren i Nginx. VIP:en publicerar bara TCP 80. Verifiera att båda poolmedlemmarna är **UP** och att ingen aktiv monitor för demo-poolen kräver TCP 80 från Service Engine när privat läge är på. [Avi HealthMonitor](https://developer.broadcom.com/xapis/vmware-avi-load-balancer/latest/data-structures/HealthMonitor/)
3. Lägg DFW-reglerna i den styrande policyn och verifiera regelordningen. Sätt **Applied To** till **Demo-Managed-Web**. Aktivera loggning för webbreglerna. Kontrollera i backendens DFW-logg att en lyckad begäran genom VIP:en har klientens egen IP som källa och träffar den avsedda gruppregeln.

| Ordning | Källa | Destination | Tjänst | Privat läge | Publikt läge |
| --- | --- | --- | --- | --- | --- |
| 1 | Demo-Avi-Monitors | Demo-Managed-Web | TCP 8081 | Allow | Allow |
| 2 | Any | Demo-Managed-Web | TCP 8081 | Drop | Drop |
| 3 | Demo-Approved-Clients | Demo-Managed-Web | TCP 80 | Allow | Allow |
| 4 | Any | Demo-Managed-Web | TCP 80 | Drop | Allow |

Byt bara åtgärd i regel 4 när du växlar läge. Regeln träffar HTTP på webb-VM:arnas vNIC. Direkta privata anrop följer därför också den regeln om de har en route till webb-VM:arna. Håll de privata backendnäten oroutade från externa klienter och behåll organisationsgränsen. [DFW-regelordning och Applied To](https://knowledge.broadcom.com/external/article/379438/troubleshooting-distributed-firewall-dfw.html)

Om DFW ser Avi Service Engine som källa för klienttrafiken kommer den taggbaserade webbregeln inte att matcha. Behåll Drop på TCP 80 tills ni kan visa klientens IP och rätt regelträff. En HTTP-header eller PROXY Protocol ändrar inte den IP-adress DFW ser. [Avi och PROXY Protocol](https://knowledge.broadcom.com/external/article/345069)

## Körordning

| Scen | Gör så här | Visa |
| --- | --- | --- |
| VPC-isolering | Kör HTTP från den godkända klienten i A till webb-VM:ens **privata IP**. Jämför samma källa och mål när VPC:erna är Isolated respektive i samma Community. | Den privata vägen fungerar i Community när DFW tillåter flödet. Isoleringsläget bryter vägen. |
| Organisationsisolering | Byt till kontot i B och testa A:s privata webb-IP från B:s klient. | B ser sin egen inventering och når inte A:s privata adress i labbet. Kontrollera routing eller Traceflow separat så att en timeout inte tolkas som bevis för orsaken. |
| Taggstyrd VIP | Kör samma HTTP-anrop mot VIP:en från båda klienterna i A. Ta bort vanliga `demo-role=client` från den godkända klienten och återställ den efter testet. | Först lyckas bara den godkända klienten. När standardetiketten försvinner försvinner även medlemskapet och samma klient blockeras. |
| Protected tag | Försök ta bort webb-VM:ens skyddade `demo-web-scope=managed` som arbetslastanvändare. Jämför med att ta bort och återställa dess vanliga roll. | Det vanliga gruppmedlemskapet förändras. Den styrande gruppen och DFW-policyn ligger kvar. |
| Publik VIP | Låt säkerhetsadministratören ändra regel 4 till Allow. Anropa samma VIP från en routbar testklient utanför den godkända gruppen. | VIP och URL är identiska. Den nya klienten får svar och B:s privata väg till A är fortfarande avskild. Återställ Drop efter testet. |
| Felsökning och tillgänglighet | Matcha ett blockerat försök mot regel-ID i DFW-loggen. Stoppa sedan Nginx på en labbbackend, invänta att Avi markerar den nere och starta den igen efter testet. | DFW förklarar åtkomstbeslutet. Avi visar backendens status och den andra VM:n fortsätter svara via samma URL. |

Kör nya TCP-anslutningar under varje test så att en befintlig session inte förväxlas med ett nytt policybeslut. Webbplatsens rubrik visar vilken backend som valdes. Använd tilldelade labbadresser.

```sh
curl -fsS --noproxy '*' --connect-timeout 2 --max-time 5 "http://$WEB_VIP/"
```
