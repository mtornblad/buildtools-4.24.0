/**
 * @param {string} name
 * @param {string} namespace
 * @param {string} vmClass
 * @param {string} storageClass
 * @param {string} passwordSecretName
 * @param {string} passwordSecretProperty
 * @param {number} controlPlaneReplicas
 * @param {number} workerReplicas
 * @param {string} tkrVersion
 *
 * @return {Properties}
 */
(function (name, namespace, vmClass, storageClass, passwordSecretName, passwordSecretProperty, controlPlaneReplicas, workerReplicas, tkrVersion) {
    /**
     * Helper: Bygger ett TKG (VKS) Cluster-manifest
     * @param {string} name - Klusternamn
     * @param {string} namespace - Supervisor-namespacet
     * @param {string} vmClass - Maskinklass (t.ex. "best-effort-small")
     * @param {string} storageClass - Lagringsklass (t.ex. "thin-disk")
     * @param {string} passwordSecretName - Namnet på den Secret som innehåller lösenordet
     * @param {string} passwordSecretProperty - Nyckeln i Secreten (Standard: "password")
     * @param {number} controlPlaneReplicas - Antal master-noder (Standard: 1)
     * @param {number} workerReplicas - Antal worker-noder (Standard: 1)
     * @param {string} tkrVersion - TKG Version (t.ex. "v1.33.6---vmware.1-fips-vkr.2")
     * @returns {Properties}
     */

    // 1. Validering av obligatoriska fält
    if (!name || !namespace || !vmClass || !storageClass) {
        throw "Saknar obligatoriska parametrar för TKG-kluster (name, namespace, vmClass, storageClass).";
    }

    // 2. Hantering av default-värden
    var finalPasswordKey = (passwordSecretProperty && passwordSecretProperty !== "") ? passwordSecretProperty : "password";
    var finalCpReplicas = (controlPlaneReplicas !== null && typeof controlPlaneReplicas !== "undefined") ? controlPlaneReplicas : 1;
    var finalWorkerReplicas = (workerReplicas !== null && typeof workerReplicas !== "undefined") ? workerReplicas : 1;
    var finalTkrVersion = tkrVersion || "v1.33.6---vmware.1-fips-vkr.2";

    var payload = new Properties();
    payload.put("apiVersion", "cluster.x-k8s.io/v1beta1");
    payload.put("kind", "Cluster");

    var metadata = new Properties();
    metadata.put("name", name);
    metadata.put("namespace", namespace);
    payload.put("metadata", metadata);

    var spec = new Properties();

    // --- Network ---
    var clusterNetwork = new Properties();
    var pods = new Properties(); pods.put("cidrBlocks", ["192.168.156.0/20"]);
    var services = new Properties(); services.put("cidrBlocks", ["10.96.0.0/12"]);
    clusterNetwork.put("pods", pods);
    clusterNetwork.put("services", services);
    spec.put("clusterNetwork", clusterNetwork);

    // --- Topology ---
    var topology = new Properties();
    topology.put("class", "builtin-generic-v3.4.0");
    topology.put("classNamespace", "vmware-system-vks-public");
    topology.put("version", finalTkrVersion);

    // --- Variables ---
    var variables = [];

    var vVmClass = new Properties(); vVmClass.put("name", "vmClass"); vVmClass.put("value", vmClass);
    var vStorageClass = new Properties(); vStorageClass.put("name", "storageClass"); vStorageClass.put("value", storageClass);
    variables.push(vVmClass);
    variables.push(vStorageClass);

    // Lägg till lösenordskonfiguration om en secret har angetts
    if (passwordSecretName) {
        var vOsConfig = new Properties();
        vOsConfig.put("name", "osConfiguration");
        
        var osVal = new Properties();
        var user = new Properties();
        user.put("user", "testuser");
        
        var passSec = new Properties();
        passSec.put("name", passwordSecretName);
        passSec.put("key", finalPasswordKey); // Använder dynamisk eller default-nyckel
        
        user.put("passwordSecret", passSec);
        osVal.put("user", user);
        vOsConfig.put("value", osVal);
        variables.push(vOsConfig);
    }

    topology.put("variables", variables);

    // --- Control Plane (Masters) ---
    var cp = new Properties();
    cp.put("replicas", finalCpReplicas);
    topology.put("controlPlane", cp);

    // --- Workers (Node Pools) ---
    var md = new Properties();
    md.put("class", "node-pool");
    md.put("name", "worker-pool");
    md.put("replicas", finalWorkerReplicas);

    var workers = new Properties();
    workers.put("machineDeployments", [md]);
    topology.put("workers", workers);

    spec.put("topology", topology);
    payload.put("spec", spec);

    System.log("✅ TKG Cluster-manifest '" + name + "' byggt.");
    System.log("   -> Master Replicas: " + finalCpReplicas);
    System.log("   -> Worker Replicas: " + finalWorkerReplicas);
    if (passwordSecretName) System.log("   -> Auth: Secret '" + passwordSecretName + "' nyckel '" + finalPasswordKey + "'");

    return payload;
});
