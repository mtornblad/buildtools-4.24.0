# VKS - Demo

Beställ ett VKS-kluster i ett befintligt Supervisor-namespace i den VPC du vill använda. För webbscenen lägger du sedan på [VKS-webbappen](vks-demo-web.yaml) i workload-klustret och använder klienterna från [Ubuntu-demon](ubuntu-vdefend-demo.md).

## Val av grundmall

| Mall | Bedömning |
| --- | --- |
| [Kubernetes Kluster v2](../project.type/src/main/resources/blueprints/Kubernetes%20Kluster%20v2/content.yaml) | Bästa grunden för en ny deployment i repot. Den använder formatVersion 2, ClusterClass 3.6 och VKr 1.35.2. |
| [Kubernetes Kluster](../project.type/src/main/resources/blueprints/Kubernetes%20Kluster/content.yaml) | Formulär finns. Den äldre VKr-versionen och det fasta content-library-ID:t binder den hårdare till ursprungsmiljön. |
| [MattiasLab](../project.type/src/main/resources/blueprints/Kubernetes%20Kluster%20MattiasLab/content.yaml) och [Eventdriven](../project.type/src/main/resources/blueprints/Kubernetes%20Kluster%20Eventdriven/content.yaml) | De har VKr 1.35.2 men använder ClusterClass 3.4 och ett fast content-library-ID. MattiasLab pekar även ut resurser som befintliga och har en egen namespace-resurs. |
| [Microservices Demo](../project.type/src/main/resources/blueprints/Microservices%20Demo/content.yaml) och [WordPress Demo](../project.type/src/main/resources/blueprints/WordPress%20Demo/content.yaml) | Exempel på appinstallation med bootstrapjobb och klustrets kubeconfig. VKr 1.35.0 är avaktiverad för nya kluster. [Broadcom KB 436733](https://knowledge.broadcom.com/external/article/436733/vkr-1350-error-could-not-resolve-krosim.html) |

## Beställ klustret

1. Importera Orchestrator-åtgärden `se.advania.vks/hashNodeAdminPassword` från `vro/actions` i den Orchestrator som katalogen använder. Åtgärden använder Node.js 24. Importera sedan **VKS - Demo** med katalogformuläret och publicera en ny version. Välj projekt och ett befintligt **Supervisor Namespace** i katalogbeställningen. Listan använder samma projektfilter som `Ubuntu - Demo`. [Blueprintens datakällor](https://knowledge.broadcom.com/external/article/459490/vmware-cloud-foundation-automation-vcfa.html)
2. Välj namespacet i den VPC du vill visa. `CCI_Supervisor_Namespace_1` använder `existing: true` och det valda namnet. `Kubernetes_Cluster_1` använder namespacets ID som `context`.
3. Välj VM-klasser för control plane och workers samt en lagringsklass i respektive rullista för det valda namespacet. Standard är en control plane och en worker. Välj tre control planes för HA eller två workers för webbscenen. Kontrollera att Pod- och Service-CIDR är fria i VPC:n och övriga nät som behöver nås.
4. Lämna det maskerade fältet **Node Admin Password** tomt för VKS standardkonto (`vmware-system-user`). Om du fyller i fältet räknar Orchestrator ut en saltad SHA-512 crypt-hash för OS-kontot `vksadmin`. Formuläret skickar hashen till mallen, som skriver den i en Kubernetes Secret i valt Supervisor-namespace. Direkta blueprintbeställningar via API kan fortfarande utelämna `node-password-hash` eller skicka en färdig hash där. Klusteråtkomst via Kubernetes använder kubeconfig från VCF Automation. [VKS ClusterClass-variabler](https://developer.broadcom.com/xapis/vmware-vsphere-kubernetes-service/latest/variable-docs.html#passwordsecret) · [Kubeconfig och RBAC](https://knowledge.broadcom.com/external/article/443208)

Standardvärdena är **`builtin-generic-v3.7.0`** och **`v1.36.6---vmware.2-vkr.3`**. I Supervisor-kontexten ska VKr visa **READY=True** och **COMPATIBLE=True** och ClusterClass ska kunna läsas. [VKr 1.36.6 i Broadcoms content library](https://wp-content.broadcom.com/v2/latest/ob-25943420-ubuntu-2404-amd64-v1.36.6---vmware.2-vkr.3/)

```sh
kubectl --context "$SUPERVISOR_CONTEXT" get kr v1.36.6---vmware.2-vkr.3
kubectl --context "$SUPERVISOR_CONTEXT" -n vmware-system-vks-public get clusterclass builtin-generic-v3.7.0
```

## Installera webbappen i workload-klustret

Ladda workload-klustrets kubeconfig från VCF Automation och ange dess kontext i `WORKLOAD_CONTEXT`. Kör från repots rot.

```sh
kubectl --context "$WORKLOAD_CONTEXT" get nodes
kubectl --context "$WORKLOAD_CONTEXT" apply -f docs/vks-demo-web.yaml
kubectl --context "$WORKLOAD_CONTEXT" -n vks-demo rollout status deployment/vks-demo-web --timeout=180s
kubectl --context "$WORKLOAD_CONTEXT" -n vks-demo get pods,svc -o wide
kubectl --context "$WORKLOAD_CONTEXT" -n vks-demo get endpointslices -l kubernetes.io/service-name=vks-demo-web
```

Manifestet beställer två Nginx-poddar och en gemensam `LoadBalancer` på TCP 80. I en Avi-integrerad miljö förväntas tjänsten få en publik Avi-VIP. Anpassa `spec.replicas` eller image-referensen i manifestet om labbet behöver fler poddar eller en speglad Nginx Unprivileged-image. Nya HTTP-anrop mot VIP:en visar poddnamnet i sidrubriken och i `X-Demo-Pod`. [Nginx Unprivileged](https://github.com/nginx/docker-nginx-unprivileged) · [Avi och VKS LoadBalancer](https://www.vmware.com/docs/isv-kubedb-vks-vcf#page=12)

## Samma VIP med taggstyrt och publikt läge

- Återanvänd godkända och nekade Ubuntu-klienter från den andra demon. Låt administrationskontot hantera protected labels och gruppen `Demo-Approved-Clients`. Poddarnas `demo-role=web` är en Kubernetes-label för appen.
- Identifiera den faktiska backendvägen i Avi och rätt enforcement point i vDefend innan du lägger åtkomstregeln. En VKS-tjänst kan gå via worker och NodePort. Vid en sådan konfiguration kan porten vid DFW vara en annan än publik TCP 80. Välj en regel som bara gäller demo-tjänsten och bevara klustrets administrations- och kontrolltrafik. För policy på poddnivå använder du den vDefend-integration som finns i miljön. [vDefend för VKS](https://blogs.vmware.com/security/2026/03/vdefend-kubernetes-workloads-vcf.html)
- Kontrollera både Avi och Kubernetes om ursprunglig käll-IP behöver synas vid DFW. Webbmanifestet väljer `externalTrafficPolicy: Local` som standard för att undvika käll-NAT vid vidarebefordran mellan workers. Verifiera att Avi skickar trafik till backends med lokala friska endpoints och att klient-IP:n syns vid den punkt där regeln körs. Nginx använder `/healthz` på port 8080 för podd-prober. Läs tjänstens `healthCheckNodePort` och Avi-poolens monitorinställning för att fastställa vilken port och källa själva lastbalanseraren använder. [Source IP i Kubernetes Services](https://kubernetes.io/docs/tutorials/services/source-ip/) · [Avi Preserve Client IP](https://developer.broadcom.com/xapis/vmware-avi-load-balancer/latest/api/applicationprofile/uuid/get/)
- Testa samma VIP med godkänd, otaggad och extern klient. Växla bara den styrande DFW-regeln för webbflödet. Bekräfta privat respektive publikt läge i DFW-loggen. VPC- och organisationsisolering testas separat via privata adresser enligt [Ubuntu-demon](ubuntu-vdefend-demo.md).

Avsluta gärna med att ersätta en demopodd via Deployment och visa att VIP:en finns kvar medan en ny podd blir redo. I webbsvaret syns det nya poddnamnet och i EndpointSlice syns den nya endpointen.
