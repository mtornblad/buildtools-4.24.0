/**
 * @param {VCFA:Host} vcfaHost
 * @param {string} vpcName
 * @param {Array/string} cidrBlocks
 * @param {string} region
 *
 * @return {CompositeType(vpcName:string,vpcUid:string,attachmentName:string,attachmentUid:string,loadBalancerName:string,loadBalancerUid:string,privateIPs:Array/string):vpcInfo}
 */
(function (vcfaHost, vpcName, cidrBlocks, region) {
    /**
     * Create a Full Stack VPC in VCF 9 (VPC + Attachment + LB)
     * @param {VCFA:Host} vcfaHost
     * @param {string} vpcName
     * @param {string[]} cidrBlocks
     * @param {string} region
     * @returns {string}
     */

    var vpcInfo = new Properties();

    var restClient = vcfaHost.createRestClient();
    var connectivityProfile = "default@" + region;
    var attachmentName = vpcName + ":default";
    // Genererar ett unikt suffix för LB-namnet för att följa standard
    var lbName = vpcName + ":vpc-lb-" + Math.random().toString(36).substring(2, 6);

    // --- 1. POST VPC (Själva nätverkscontainern) ---
    System.log("Step 1/3: Provisioning VPC: " + vpcName);
    var vpcPayload = {
        "apiVersion": "vpc.nsx.vmware.com/v1alpha1",
        "kind": "VPC",
        "metadata": { "name": vpcName },
        "spec": { 
            "regionName": region, 
            "privateIPs": cidrBlocks 
        }
    };

    var vpcRes = restClient.execute(restClient.createRequest("POST", "/cci/kubernetes/apis/vpc.nsx.vmware.com/v1alpha1/vpcs", JSON.stringify(vpcPayload)));
    if (vpcRes.statusCode >= 400) {
        throw "VPC Creation Failed: " + vpcRes.contentAsString;
    } else {
        System.log("VPC Creation OK: " + vpcRes.contentAsString);
        var jsonResponse = JSON.parse(vpcRes.contentAsString)
        vpcInfo.put("vpcName", jsonResponse["metadata"]["name"]);
        vpcInfo.put("vpcUid", jsonResponse["metadata"]["uid"]);
        vpcInfo.put("privateIPs",cidrBlocks);
    }

    // --- 2. WAIT (Kritiskt för att NSX ska hinna realisera VPC-objektet innan attachment) ---
    System.log("Waiting 5s for VPC realization...");
    System.sleep(5000); 

    // --- 3. POST ATTACHMENT (Routing och Connectivity) ---
    System.log("Step 2/3: Creating VPC Attachment: " + attachmentName);
    var attachPayload = {
        "apiVersion": "vpc.nsx.vmware.com/v1alpha1",
        "kind": "VPCAttachment",
        "metadata": { "name": attachmentName },
        "spec": { 
            "vpcName": vpcName, 
            "vpcConnectivityProfileName": connectivityProfile 
        }
    };
    var attRes = restClient.execute(restClient.createRequest("POST", "/cci/kubernetes/apis/vpc.nsx.vmware.com/v1alpha1/vpcattachments", JSON.stringify(attachPayload)));
    if (attRes.statusCode >= 400) {
        System.error("Attachment Failed: " + attRes.contentAsString);
    } else {
        System.log("Attachment OK: " + attRes.contentAsString);
        var jsonResponse = JSON.parse(attRes.contentAsString)
        vpcInfo.put("attachmentName", jsonResponse["metadata"]["name"]);
        vpcInfo.put("attachmentUid", jsonResponse["metadata"]["uid"]);
    }

    // --- 4. POST LOAD BALANCER (Aktiverar LB-tjänsten) ---
    System.log("Step 3/3: Provisioning Load Balancer: " + lbName);
    var lbPayload = {
        "apiVersion": "vpc.nsx.vmware.com/v1alpha1",
        "kind": "LoadBalancer",
        "metadata": { "name": lbName },
        "spec": { 
            "regionName": region, 
            "vpcName": vpcName 
        }
    };
    var lbRes = restClient.execute(restClient.createRequest("POST", "/cci/kubernetes/apis/vpc.nsx.vmware.com/v1alpha1/loadbalancers", JSON.stringify(lbPayload)));

    if (lbRes.statusCode >= 400) {
        System.error("LB Creation Failed: " + lbRes.contentAsString);
    } else {
        System.log("LB Creation OK: " + lbRes.contentAsString);
        System.log("Full Stack VPC '" + vpcName + "' is now ready.");
        var jsonResponse = JSON.parse(lbRes.contentAsString)
        vpcInfo.put("loadBalancerName", jsonResponse["metadata"]["name"]);
        vpcInfo.put("loadBalancerUid", jsonResponse["metadata"]["uid"]); 
    }

    return vpcInfo;
});
