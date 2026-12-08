/**
 * Lists networks available to a Supervisor namespace in its VPC.
 *
 * @param {string} namespaceName - Supervisor namespace selected in the blueprint.
 * @param {string} accessMode - Optional filter: All, Private, PrivateTGW or Public.
 * @return {Array/Properties}
 */
(function (namespaceName, accessMode) {
    function option(value, label) {
        var properties = new Properties();
        properties.put("value", value);
        properties.put("label", label);
        return properties;
    }

    function normalizeMode(mode) {
        return String(mode).trim().replace(/[_-]/g, "").toLowerCase();
    }

    var modeLabels = {
        private: "Private",
        privatetgw: "Private TGW",
        public: "Public",
        l2only: "L2 Only"
    };
    var filter = normalizeMode(accessMode || "All");
    if (filter !== "all" && !Object.prototype.hasOwnProperty.call(modeLabels, filter)) {
        throw new Error("Unsupported VPC network access mode: " + accessMode);
    }

    var options = [option("default", "Namespace default network")];
    namespaceName = String(namespaceName || "").trim();
    if (!namespaceName) {
        return options;
    }

    var host = System.getModule("se.ts.vcfa").getPerUserVcfaHost();
    var cciService = new VCFACciService(host);
    var namespaces = cciService.allSupervisorNamespaces;
    var namespace = null;
    for (var index = 0; index < namespaces.length; index++) {
        if (String(namespaces[index].name) === namespaceName) {
            if (namespace) {
                throw new Error("More than one Supervisor namespace is named " + namespaceName);
            }
            namespace = namespaces[index];
        }
    }
    if (!namespace || !namespace.k8sId) {
        throw new Error("Could not resolve Supervisor namespace " + namespaceName);
    }

    var namespaceUrn = String(namespace.k8sId);
    var namespacePrefix = "urn:vcloud:namespace:";
    if (namespaceUrn.indexOf(namespacePrefix) !== 0) {
        namespaceUrn = namespacePrefix + namespaceUrn;
    }
    var path = "/proxy/k8s/namespaces/" + namespaceUrn +
        "/apis/crd.nsx.vmware.com/v1alpha1/namespaces/" + encodeURIComponent(namespaceName);
    var client = host.createRestClient();

    function listNetworks(collection, kind) {
        var networks = [];
        var continuation = "";
        do {
            var url = path + "/" + collection + "?limit=200";
            if (continuation) {
                url += "&continue=" + encodeURIComponent(continuation);
            }
            var response = client.execute(client.createRequest("GET", url, null));
            if (response.statusCode !== 200) {
                throw new Error("Could not list " + collection + " in " + namespaceName +
                    " (HTTP " + response.statusCode + ")");
            }

            var page = JSON.parse(response.contentAsString);
            if (!page || !Array.isArray(page.items)) {
                throw new Error("Invalid " + collection + " response for " + namespaceName);
            }
            page.items.forEach(function (item) {
                var metadata = item.metadata;
                if (!metadata || !metadata.name || metadata.deletionTimestamp) {
                    return;
                }
                var access = item.spec && item.spec.accessMode || "Unspecified";
                var mode = normalizeMode(access);
                if (filter === "all" || filter === mode) {
                    networks.push({
                        value: kind + "/" + metadata.name,
                        label: metadata.name + " (" + kind + ", " + (modeLabels[mode] || access) + ")"
                    });
                }
            });
            continuation = page.metadata && page.metadata.continue;
        } while (continuation);
        return networks;
    }

    var networks = listNetworks("subnets", "Subnet").concat(listNetworks("subnetsets", "SubnetSet"));
    networks.sort(function (first, second) {
        return first.label.localeCompare(second.label);
    });
    networks.forEach(function (network) {
        options.push(option(network.value, network.label));
    });
    return options;
});
