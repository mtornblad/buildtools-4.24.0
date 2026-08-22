/**
 * @param {VRA:Project} project - VMware Cloud Foundation Automation Project
 *
 * @return {Array/Properties}
 */
(function (project) {
    var result = new Array();
    if (!project || !project.zones) {
        return result;
    }

    var hostZones = VraEntitiesFinder.getCloudZones(project.host);

    for (var i = 0; i < project.zones.length; i++) {
        var zoneId = project.zones[i].zoneId;
        var prop = new Properties();
        var zoneName = "";
        for (var j = 0; j < hostZones.length; j++) {
            if (hostZones[j].id == zoneId) {
                zoneName = hostZones[j].name;
                break;
            }
        }

        result.push({
        'zoneName' : zoneName,
            'zoneId': zoneId,
        });
    }

    return result;
});
