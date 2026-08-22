/**
 * @param {string} projectName
 *
 * @return {Properties}
 */
(function (projectName) {

    var myVCFAHost = System.getModule("se.ts").getConfigurationElementAttributeValue("/TS", "hosts", "sharedVCFAHost");
    var myVCFACciService = new VCFACciService(myVCFAHost);
    var myVCFANamespaces;

    if (projectName) {
        myVCFANamespaces = myVCFACciService.getSupervisorNamespacesForProject(projectName);
    } else {
        myVCFANamespaces = myVCFACciService.allSupervisorNamespaces;
    }

    var ns = new Properties();
    for (element of myVCFANamespaces) {
        ns.put(element.name, element.name);
    }

    return ns;
});
