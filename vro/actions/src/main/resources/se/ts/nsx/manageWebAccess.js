/**
 * Manages the Default Space DFW policy for an Ubuntu web demo deployment.
 *
 * @param {string} operation - Create, read or delete.
 * @param {string} deploymentId
 * @param {string} projectName
 * @param {string} namespaceName
 * @param {string} serviceName
 * @param {string} clientLabel
 * @return {string}
 */
(function (operation, deploymentId, projectName, namespaceName, serviceName, clientLabel) {
    if (!/^[a-zA-Z0-9][a-zA-Z0-9-]{0,62}$/.test(deploymentId || "")) {
        throw new Error("Missing or invalid demo deployment ID");
    }
    if (["create", "read", "delete"].indexOf(operation) === -1) {
        throw new Error("Unsupported web access operation: " + operation);
    }

    var configuration = System.getModule("se.ts");
    function setting(key) {
        var value = configuration.getConfigurationElementAttributeValue("/TS", "Ubuntu Web Demo", key);
        if (!value) {
            throw new Error("Missing /TS/Ubuntu Web Demo configuration attribute " + key);
        }
        return value;
    }

    var nsx = setting("nsxRestHost");
    var policyId = "ubuntu-web-demo-" + deploymentId;
    var domain = "/infra/domains/default";
    var policyPath = domain + "/security-policies/" + policyId;
    var clientGroupPath = domain + "/groups/" + policyId + "-clients";
    var vipGroupPath = domain + "/groups/" + policyId + "-vips";
    var nsxApi = "/policy/api/v1";
    var httpService = "/infra/services/HTTP";

    function nsxRequest(method, path, body, allowNotFound) {
        var request = nsx.createRequest(method, nsxApi + path, body ? JSON.stringify(body) : null);
        request.setHeader("Accept", "application/json");
        if (body) {
            request.setHeader("Content-Type", "application/json");
        }
        var response = request.execute();
        if (response.statusCode === 404 && allowNotFound) {
            return null;
        }
        if (response.statusCode >= 200 && response.statusCode < 300) {
            return response.contentAsString ? JSON.parse(response.contentAsString) : null;
        }
        throw new Error("NSX " + method + " " + path + " returned HTTP " + response.statusCode);
    }

    function deletePolicy() {
        nsxRequest("DELETE", policyPath, null, true);
        nsxRequest("DELETE", vipGroupPath, null, true);
        nsxRequest("DELETE", clientGroupPath, null, true);
    }

    if (operation === "delete") {
        deletePolicy();
        return "";
    }
    if (operation === "read") {
        var group = nsxRequest("GET", vipGroupPath);
        return group.expression[0].ip_addresses.join(", ");
    }

    if (!/^[A-Za-z0-9]([A-Za-z0-9_.-]{0,61}[A-Za-z0-9])?$/.test(clientLabel || "")) {
        throw new Error("Private web access requires a valid protected demo-access label value");
    }
    if (!projectName || !namespaceName || !/^vm-lb-[a-z0-9-]+$/.test(serviceName || "")) {
        throw new Error("Missing or invalid web service lookup parameters");
    }

    var frontendGroup = String(setting("aviFrontendGroupPath"));
    var labelScope = String(setting("clientLabelScope"));
    var memberType = String(setting("clientLabelMemberType"));
    if (!/^\/infra\/domains\/default\/groups\/[A-Za-z0-9_.-]+$/.test(frontendGroup) ||
        /[|\r\n]/.test(labelScope) ||
        ["VirtualMachine", "SegmentPort", "VpcSubnetPort"].indexOf(memberType) === -1) {
        throw new Error("Invalid Avi frontend group or client-label tag configuration");
    }
    nsxRequest("GET", httpService);

    var host = System.getModule("se.ts.vcfa").getSharedVcfaHost();
    var cci = new VCFACciService(host);
    var namespace = cci.getSupervisorNamespace(projectName, namespaceName);
    if (!namespace || !namespace.k8sId) {
        throw new Error("Could not resolve Supervisor namespace " + namespaceName + " in " + projectName);
    }
    var namespaceUrn = String(namespace.k8sId);
    var namespacePrefix = "urn:vcloud:namespace:";
    if (namespaceUrn.indexOf(namespacePrefix) !== 0) {
        namespaceUrn = namespacePrefix + namespaceUrn;
    }
    var servicePath = "/proxy/k8s/namespaces/" + namespaceUrn +
        "/apis/vmoperator.vmware.com/v1alpha3/namespaces/" + encodeURIComponent(namespaceName) +
        "/virtualmachineservices/" + encodeURIComponent(serviceName);
    var cciClient = host.createRestClient();

    var vipAddresses = [];
    for (var attempt = 0; attempt < 60 && !vipAddresses.length; attempt++) {
        var response = cciClient.execute(cciClient.createRequest("GET", servicePath, null));
        if (response.statusCode === 200) {
            var service = JSON.parse(response.contentAsString);
            if (!service.metadata.labels || service.metadata.labels["demo-deployment"] !== deploymentId) {
                throw new Error("The web service does not belong to this demo deployment");
            }
            var status = service.status && service.status.loadBalancer;
            var ingress = status && status.ingress || [];
            ingress.forEach(function (address) {
                // Accept literal host addresses. NSX validates the IP syntax on the group request.
                var ip = address && address.ip;
                if (typeof ip === "string" && /^[0-9a-fA-F:.]+$/.test(ip) &&
                    /[.:]/.test(ip) && vipAddresses.indexOf(ip) === -1) {
                    vipAddresses.push(ip);
                }
            });
        } else if (response.statusCode !== 404) {
            throw new Error("Reading " + serviceName + " via CCI returned HTTP " + response.statusCode);
        }
        if (!vipAddresses.length) {
            System.sleep(5000);
        }
    }
    if (!vipAddresses.length) {
        throw new Error("Timed out waiting for an Avi VIP on " + serviceName);
    }
    for (var memberCheck = 0; memberCheck < 24; memberCheck++) {
        var frontendMembers = nsxRequest("GET", frontendGroup + "/members/vifs");
        if (frontendMembers && frontendMembers.results && frontendMembers.results.length > 0) {
            break;
        }
        System.sleep(5000);
    }
    if (memberCheck === 24) {
        throw new Error("Avi frontend group has no effective interfaces");
    }

    function groupPayload(id, displayName, expression) {
        return {
            resource_type: "Group",
            id: id,
            display_name: displayName,
            expression: [expression]
        };
    }

    function rule(id, title, action, source, order) {
        return {
            resource_type: "Rule",
            id: id,
            display_name: title,
            action: action,
            sequence_number: order,
            source_groups: [source],
            destination_groups: [vipGroupPath],
            services: [httpService],
            direction: "IN",
            logged: true
        };
    }

    var policy = {
        resource_type: "SecurityPolicy",
        id: policyId,
        display_name: "Ubuntu Web Demo " + deploymentId,
        category: "Environment",
        stateful: true,
        scope: [frontendGroup],
        rules: [
            rule("allow-labelled", "Allow labelled demo clients", "ALLOW", clientGroupPath, 10),
            rule("drop-other", "Drop other web clients", "DROP", "ANY", 20)
        ]
    };

    try {
        nsxRequest("PATCH", clientGroupPath, groupPayload(policyId + "-clients", "Ubuntu clients " + clientLabel + " (" + deploymentId + ")", {
            resource_type: "Condition",
            member_type: memberType,
            key: "Tag",
            operator: "EQUALS",
            scope_operator: "EQUALS",
            value: labelScope + "|" + clientLabel
        }));
        nsxRequest("PATCH", vipGroupPath, groupPayload(policyId + "-vips", "Ubuntu web VIP " + deploymentId, {
            resource_type: "IPAddressExpression",
            ip_addresses: vipAddresses
        }));
        nsxRequest("PATCH", policyPath, policy);
        nsxRequest("POST", policyPath + "?action=revise&operation=insert_top", policy);

        var realizationPath = "/infra/realized-state/status?intent_path=" + encodeURIComponent(policyPath);
        for (var check = 0; check < 24; check++) {
            var realization = nsxRequest("GET", realizationPath, null, true);
            if (realization) {
                var realized = realization.consolidated_status && realization.consolidated_status.consolidated_status;
                if (realization.publish_status === "REALIZED" || realized === "SUCCESS") {
                    return vipAddresses.join(", ");
                }
                if (realization.publish_status === "ERROR" || realized === "ERROR") {
                    throw new Error("NSX could not realize " + policyId);
                }
            }
            System.sleep(5000);
        }
        throw new Error("Timed out waiting for NSX to realize " + policyId);
    } catch (error) {
        try {
            deletePolicy();
        } catch (cleanupError) {
            System.warn("Could not clean up " + policyId + ": " + cleanupError);
        }
        throw error;
    }
});
