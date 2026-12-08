# Ubuntu-demo med Avi och vDefend

**Ubuntu - Web Server Demo** installerar Nginx och visar serverns datornamn via en gemensam, publik Avi-VIP. **Private Web Access** väljer om mallen ska lägga en DFW-policy framför webbservern. **Ubuntu - Client Demo** skapar testklienter på det nät du väljer. För en klient som ska få komma åt webben anger du samma **Client Label** som i webbeställningen.

## Nätval

I båda mallarna väljer du **Namespace**, **Network Access Mode** och **Virtual Machine Network**. Listan visar Subnet och SubnetSet som Supervisor exponerar i namespacet. **Namespace default network** låter Supervisor välja standardnätet. Nätvalet för VM:n och åtkomsten till den publika Avi-VIP:n styrs oberoende av varandra.

Dropdownen använder `se.ts.supervisor/getVpcNetworkOptions` och den befintliga per-user VCFA-anslutningen `/TS/hosts`, attributet `perUserVcfaHostSid`.

## Active Directory på Ubuntu-klienten

Välj **Active Directory** i **Ubuntu - Client Demo**. Profilen **sdemo.lan** använder samma domän och DNS-servrar som Windows-mallen i repot, `10.0.37.42` och `10.0.229.110`. Klienten får DNS-suffixet `sdemo.lan` och vDefend-labeln `vcf.vdefend.security/ad-domain=sdemo.lan` när VM:n skapas. Använd labeln för den NSX-grupp som behöver nå domänkontrollanterna under joinen.

Ange **AD Join Account** och **AD Join Password** för ett konto med delegerad rätt att skapa datorobjekt. Lösenordet är maskerat i formuläret och levereras i VM:ns bootstrap-Secret via cloud-init. Bootstrapdata kan finnas kvar i Supervisor och i cloud-inits cache. Använd ett delegerat labbkonto för det flödet. **No domain join** använder klientens vanliga DNS-inställningar.

När VM:n startar installerar cloud-init realmd och SSSD och ansluter klienten till vald domän. Nätet behöver ge klienten åtkomst till profilens DNS, domänkontrollanterna och Ubuntus paketkälla. Verifiera med `sudo cloud-init status --long`, `realm list` och `sudo adcli testjoin`. Deploymentöversikten visar beställd domän och DNS. VM:ns status **Created** anger att VM:n har skapats. [Ubuntus guide för AD-anslutning](https://ubuntu.com/server/docs/how-to/sssd/with-active-directory/)

För en ytterligare domän lägger du till en post under `variables.ad-profiles` i klientmallen och samma profil-ID som val i `inputs.ad-profile.oneOf` och custom formens `ad-profile.valueList`. Ange domänens DNS-servrar och ett giltigt vDefend-labelvärde. `computer-ou` kan lämnas tomt för AD:s standardcontainer eller anges som exempelvis `OU=Linux Clients,DC=ad,DC=example,DC=com`.

## Förbered privat webbåtkomst

1. Importera vRO-actionen `se.ts.nsx/manageWebAccess` och de tre workflowen i **TS → NSX → Ubuntu Demo**. Registrera **Custom.UbuntuDemoWebAccess** i VCFA och koppla Create, Read och Delete till de importerade workflowen. Vid import till en annan org behöver Custom Resource-exportens org-ID och vRO-endpoint motsvara den miljön. Synka därefter mallarna och deras formulär.
2. Skapa ett vRO Configuration Element med namnet **Ubuntu Web Demo** i kategorin **TS**. Lägg till attributen nedan. Webbnamespacet nås via repots `/TS/hosts`, attributet `sharedVcfaHostSid`.
3. Kontrollera i labbet att frontendsidans Avi Service Engine-vNIC omfattas av DFW, även vid failover, och att trafiken dit har klientens käll-IP och den publika VIP:n som destination. Kontrollera även DFW:s exkluderingslista och högre prioriterade regler. Den här mallen förutsätter en Avi-datapath där DFW ser den publika VIP:n. [Avi-trafik via Service Engine](https://ip-man.blog/2026/11/15/avi-and-vcf-9-1-vpcs-vip-to-service-engine/) · [DFW på Avi Service Engines](https://knowledge.broadcom.com/external/article/345075/packet-drops-due-to-asymmetric-traffic-f.html)

| Attribut | Typ | Värde |
| --- | --- | --- |
| `nsxRestHost` | `REST:RESTHost` | NSX Manager med rätt att läsa och hantera grupper och DFW-policyer i Default Space. |
| `aviFrontendGroupPath` | `string` | Sökväg till gruppen med Avi Service Engine-vNIC:arna som tar emot trafik på VIP:n, exempelvis `/infra/domains/default/groups/demo-avi-frontend`. |
| `clientLabelScope` | `string` | Det exakta NSX Tag Scope som realiseras när klienten får `vcf.vdefend.security.protected/demo-access`. |
| `clientLabelMemberType` | `string` | Objekttypen som taggen finns på i NSX, `VirtualMachine`, `SegmentPort` eller `VpcSubnetPort`. |

Kontrollera **Tag**, **Scope** och **View Members** på en märkt testklient. Actionen matchar det konfigurerade scopet och labelns värde exakt. En protected label kräver motsvarande behörighet i VCFA. Lämna fältet tomt när du beställer en omärkt testklient. [Security labels och grupper i VCF Automation](https://blogs.vmware.com/security/2026/11/self-service-security-with-vdefend-and-vcf-automation.html)

## Kör demot

1. Beställ två klienter på valfria nät. Ange till exempel `demo-client` på den första och lämna labeln tom på den andra. Ange ett lösenord till demokontot för att kunna logga in via respektive konsol.
2. Beställ två webbnoder med **Private Web Access** och **Client Label** `demo-client`. Supervisor tilldelar en publik VIP. Workflowet läser VIP:n från `VirtualMachineService`, skapar en dynamisk klientgrupp och en IP-adressgrupp för VIP:n och väntar på att NSX realiserar policyn innan webb-VM:arna skapas. Privat läge kräver att Avi kan tilldela VIP:n innan poolen får sina webb-VM:ar. [VirtualMachineService](https://vm-operator.readthedocs.io/en/docs-stable/concepts/services-networking/vm-service/)
3. Kör `curl --connect-timeout 4 http://<VIP>/` från den märkta klienten, den omärkta klienten och en extern klient. Den märkta klienten ska se ett datornamn. De övriga ska blockeras. Kontrollera **Allow labelled demo clients** och **Drop other web clients** i NSX. Båda reglerna matchar webb-VIP:n på TCP 80, med Allow före Drop.
4. För publikt läge gör du en beställning med **Private Web Access** avmarkerad. Vanlig routing och ordinarie brandväggsregler gäller då för webb-VIP:n. Om klienter ligger i olika orgs behöver deras nät ha en väg till VIP:n. Grupperna och demo-policyn rensas när den privata webbdeploymenten tas bort.

Klientgruppens medlemskap följer taggarna löpande. VIP-gruppen får adressen vid provisionering. Om VIP:n tilldelas på nytt utanför deploymentens livscykel behöver policyn uppdateras genom en ny provisionering.
