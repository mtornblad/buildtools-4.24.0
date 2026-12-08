# Ubuntu-demo med Avi och vDefend

**Ubuntu - Web Server Demo** installerar Nginx och visar serverns datornamn via en gemensam, publik Avi-VIP. Befintliga NSX-regler och grupper styr åtkomsten. **Ubuntu - Client Demo** skapar testklienter på det nät du väljer. Ange **Skyddad klientetikett** med det värde som den befintliga klientgruppen matchar.

## Nätval

**Ubuntu - Web Server Demo** ansluter webbservrarna till SubnetSet `vm-default` i valt **Supervisor-namespace**. Välj ett namespace där `vm-default` finns. I **Ubuntu - Client Demo** väljer du även **Filtrera nätverk** och **Klientens nätverk**. Listan visar Subnet och SubnetSet som Supervisor exponerar i namespacet. Välj **Namespace default network** för att använda klientnamespacets standardnät. Befintliga NSX-regler styr åtkomsten till den publika Avi-VIP:n.

Dropdownen använder `se.ts.supervisor/getVpcNetworkOptions` och den befintliga per-user VCFA-anslutningen `/TS/hosts`, attributet `perUserVcfaHostSid`.

## Active Directory på Ubuntu-klienten

Välj **Active Directory-domän** i **Ubuntu - Client Demo**. Profilen **sdemo.lan** använder samma domän och DNS-servrar som Windows-mallen i repot, `10.0.37.42` och `10.0.229.110`. Klienten får DNS-suffixet `sdemo.lan` och vDefend-labeln `vcf.vdefend.security/ad-domain=sdemo.lan` när VM:n skapas. Använd labeln för den NSX-grupp som behöver nå domänkontrollanterna under joinen.

Ange **Konto för domänanslutning** och **Lösenord för domänanslutning** för ett konto med delegerad rätt att skapa datorobjekt. Lösenordet är maskerat i formuläret och levereras i VM:ns bootstrap-Secret via cloud-init. Bootstrapdata kan finnas kvar i Supervisor och i cloud-inits cache. Använd ett delegerat labbkonto för det flödet. **Ingen domänanslutning** använder klientens vanliga DNS-inställningar.

När VM:n startar installerar cloud-init realmd och SSSD och ansluter klienten till vald domän. Nätet behöver ge klienten åtkomst till profilens DNS, domänkontrollanterna och Ubuntus paketkälla. Verifiera med `sudo cloud-init status --long`, `realm list` och `sudo adcli testjoin`. Deploymentöversikten visar beställd domän och DNS. VM:ns status **Created** anger att VM:n har skapats. [Ubuntus guide för AD-anslutning](https://ubuntu.com/server/docs/how-to/sssd/with-active-directory/)

För en ytterligare domän lägger du till en post under `variables.ad-profiles` i klientmallen och samma profil-ID som val i `inputs.ad-profile.oneOf` och custom formens `ad-profile.valueList`. Ange domänens DNS-servrar och ett giltigt vDefend-labelvärde. `computer-ou` kan lämnas tomt för AD:s standardcontainer eller anges som exempelvis `OU=Linux Clients,DC=ad,DC=example,DC=com`.

## Kör demot

1. Beställ två klienter på de nät du vill testa. Ange labelvärdet för den befintliga NSX-gruppen på den första klienten och lämna labeln tom på den andra.
2. Beställ två webbnoder. Öppna den gemensamma Avi-adressen som visas i deploymentöversikten. Under **Webbservrar** finns en webbkonsol per maskin. Om en befintlig NSX-regel använder en VIP-grupp, kontrollera att den tilldelade VIP:n ingår i gruppen.
3. Kör `curl --connect-timeout 4 http://<VIP>/` från de båda klienterna. Vid begränsad åtkomst ska klienten i den tillåtna gruppen se datornamnet och övriga klienter blockeras enligt gällande NSX-regler. Om klienterna ligger i olika organisationer behöver deras nät ha en väg till VIP:n.
