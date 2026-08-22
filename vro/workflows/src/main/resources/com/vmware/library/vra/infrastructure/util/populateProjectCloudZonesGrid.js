/**
 * Auto populates the cloud zones data grid of a project
 * @param {VRA:Project} project - VMware Cloud Foundation Automation Project
 *
 * @return {Array/Properties}
 */
(function (project) {
    var result = new Array();
    if (!project || !project.zonesExtension) {
        return result;
    }
    var hostZones = VraEntitiesFinder.getCloudZones(project.host);
    var hostZonesProps = new Properties();
    if (hostZones) {
        Object.keys(hostZones).forEach(function(key) {
            hostZonesProps.put(hostZones[key].id, hostZones[key]);
        });
    }
    var zonesExtnParsed = JSON.parse(project.zonesExtension);

    for (var i = 0; i < zonesExtnParsed.length; i++) {
        var projectZone = zonesExtnParsed[i];
        var hostZone = hostZonesProps.get(projectZone.zoneId);
        if (hostZone) {
            var gridRow = new Properties();
            gridRow.put("cloudZone", hostZone);
            gridRow.put("provisioningPriority", projectZone.priority);
            gridRow.put("instancesLimit", projectZone.maxNumberInstances);
            gridRow.put("cpuLimit", projectZone.cpuLimit);
            gridRow.put("memoryLimitMB", projectZone.memoryLimitMB);
            gridRow.put("storageLimitGB", projectZone.storageLimitGB);
            result.push(gridRow);
         }
     }
     return result;
});
