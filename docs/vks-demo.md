# VKS - Demo

Använd samma klienter och samma upplägg för publik och taggstyrd webb som i [Ubuntu-demon](ubuntu-vdefend-demo.md). I VKS beställer du ett kluster och valfritt en webbapplikation. Poddnamnet i svaret visar vilken podd som tog emot anropet.

## Val av grundmall

| Mall | Bedömning |
| --- | --- |
| [Kubernetes Kluster v2](../project.type/src/main/resources/blueprints/Kubernetes%20Kluster%20v2/content.yaml) | Bästa grunden för en ny deployment i repot. Den använder formatVersion 2, ClusterClass 3.6 och VKr 1.35.2. |
| [Kubernetes Kluster](../project.type/src/main/resources/blueprints/Kubernetes%20Kluster/content.yaml) | Formulär finns. Den äldre VKr-versionen och det fasta content-library-ID:t binder den hårdare till ursprungsmiljön. |
| [MattiasLab](../project.type/src/main/resources/blueprints/Kubernetes%20Kluster%20MattiasLab/content.yaml) och [Eventdriven](../project.type/src/main/resources/blueprints/Kubernetes%20Kluster%20Eventdriven/content.yaml) | De har VKr 1.35.2 men använder ClusterClass 3.4 och ett fast content-library-ID. MattiasLab pekar även ut resurser som befintliga och har en egen namespace-resurs. |
| [Microservices Demo](../project.type/src/main/resources/blueprints/Microservices%20Demo/content.yaml) och [WordPress Demo](../project.type/src/main/resources/blueprints/WordPress%20Demo/content.yaml) | Exempel på appinstallation med bootstrapjobb och klustrets kubeconfig. VKr 1.35.0 är avaktiverad för nya kluster. [Broadcom KB 436733](https://knowledge.broadcom.com/external/article/436733/vkr-1350-error-could-not-resolve-krosim.html) |

## Beställ kluster och webbapp

1. Importera **VKS - Demo** med katalogformuläret. Verifiera i miljön att CCI kan skapa både Supervisor- och gästresurser. Webbappen använder `CCI.TKG.Resource` med klustrets resurs-ID som kontext. [CCI-mallar och TKG Resource](https://blogs.vmware.com/cloud-foundation/2024/11/05/vmware-cloud-foundation-vcf-automation-infrastructure-as-code-iac-cloud-consumption-interface-cci-in-templates/)
2. Välj ett befintligt Supervisor-namespace i den VPC du vill visa. Välj lagringsklass och VM-klasser som erbjuds där. Standardprofilen är 1 control plane och 1 worker. Välj 3 control planes för HA eller 2 workers med 2 webbrepliker för att visa poddar på olika workers. Kontrollera att önskad ClusterClass och VKr är tillgängliga och att Pod- och Service-CIDR är fria i VPC:n och övriga nät som behöver nås.
3. Aktivera **Install Demo Web Server** om du vill ha Nginx och en gemensam `LoadBalancer`-adress. I en Avi-integrerad miljö ska den resulterande tjänsten få en publik Avi-VIP. Standardimagen är pinnad med digest. Byt till en speglad Nginx Unprivileged-image om labbet hämtar från Harbor. [Nginx Unprivileged](https://github.com/nginx/docker-nginx-unprivileged)
4. Använd VCF Automations kubeconfig för klusteråtkomst. **Node Admin Password Hash** gäller OS-kontot `vksadmin` på noderna. Fältet är maskerat och frivilligt. För ett eget lösenord kör du `openssl passwd -6` interaktivt och klistrar in den resulterande hashen. Med tomt fält sköter VKS lösenordet. [VKS ClusterClass-variabler](https://developer.broadcom.com/xapis/vmware-vsphere-kubernetes-service/latest/variable-docs.html#passwordsecret) · [Kubeconfig och RBAC](https://knowledge.broadcom.com/external/article/443208)

Standardvärdena är **`builtin-generic-v3.7.0`** och **`v1.36.6---vmware.2-vkr.3`**. Kör kontrollen i Supervisor-kontexten. VKr behöver visa **READY=True** och **COMPATIBLE=True** och ClusterClass ska kunna läsas. [VKr 1.36.6 i Broadcoms content library](https://wp-content.broadcom.com/v2/latest/ob-25943420-ubuntu-2404-amd64-v1.36.6---vmware.2-vkr.3/) · [VKS 3.7 Release Notes](https://techdocs.broadcom.com/us/en/vmware-cis/vcf/vcf-service-administration-and-development/9-1/release-notes/vks-release-notes/vmware-tanzu-kubernetes-grid-service-37-release-notes.html)

```sh
kubectl --context "$SUPERVISOR_CONTEXT" get kr v1.36.6---vmware.2-vkr.3
kubectl --context "$SUPERVISOR_CONTEXT" -n vmware-system-vks-public get clusterclass builtin-generic-v3.7.0
```

Använd den workload-kubeconfig som hör till rätt labbkluster och kontrollera aktuell kontext innan du kör kommandona.

```sh
kubectl config current-context
kubectl get nodes
kubectl -n vks-demo rollout status deployment/vks-demo-web --timeout=180s
kubectl -n vks-demo get pods,svc -o wide
kubectl -n vks-demo get endpointslices -l kubernetes.io/service-name=vks-demo-web
```

Service-adressen kan tilldelas efter att deploymenten rapporterar resurser skapade. När VIP:en syns i Service-status kan du göra nya HTTP-anrop från demoklienterna och visa `X-Demo-Pod` eller sidans rubrik. [Avi och VKS LoadBalancer](https://www.vmware.com/docs/isv-kubedb-vks-vcf#page=12)

## Samma VIP med taggstyrt och publikt läge

- Återanvänd godkända och nekade Ubuntu-klienter från den andra demon. Låt administrationskontot hantera protected labels och gruppen `Demo-Approved-Clients`. Poddarnas `demo-role=web` är en Kubernetes-label för appen.
- Identifiera den faktiska backendvägen i Avi och rätt enforcement point i vDefend innan du lägger åtkomstregeln. En VKS-tjänst kan gå via worker och NodePort. Vid en sådan konfiguration kan porten vid DFW vara en annan än publik TCP 80. Välj en regel som bara gäller demo-tjänsten och bevara klustrets administrations- och kontrolltrafik. För policy på poddnivå använder du den vDefend-integration som finns i miljön. [vDefend för VKS](https://blogs.vmware.com/security/2026/03/vdefend-kubernetes-workloads-vcf.html)
- Kontrollera både Avi och Kubernetes om ursprunglig käll-IP behöver synas vid DFW. Mallen väljer `externalTrafficPolicy: Local` som standard för att undvika käll-NAT vid vidarebefordran mellan workers. Verifiera att Avi skickar trafik till backends med lokala friska endpoints och att klient-IP:n syns vid den punkt där regeln körs. Nginx använder `/healthz` på port 8080 för podd-prober. Läs tjänstens `healthCheckNodePort` och Avi-poolens monitorinställning för att fastställa vilken port och källa själva lastbalanseraren använder. [Source IP i Kubernetes Services](https://kubernetes.io/docs/tutorials/services/source-ip/) · [Avi Preserve Client IP](https://developer.broadcom.com/xapis/vmware-avi-load-balancer/latest/api/applicationprofile/uuid/get/)
- Testa samma VIP med godkänd, otaggad och extern klient. Växla bara den styrande DFW-regeln för webbflödet. Bekräfta privat respektive publikt läge i DFW-loggen. VPC- och organisationsisolering testas separat via privata adresser enligt [Ubuntu-demon](ubuntu-vdefend-demo.md).

Avsluta gärna med att ersätta en demopodd via Deployment och visa att VIP:en finns kvar medan en ny podd blir redo. I webbsvaret syns det nya poddnamnet och i EndpointSlice syns den nya endpointen.
