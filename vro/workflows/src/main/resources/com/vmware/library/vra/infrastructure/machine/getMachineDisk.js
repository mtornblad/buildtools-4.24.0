/**
 * Get Machine Disk By Machine and Disk ID.
 * @param {VRA:Machine} machine
 * @param {string} diskId
 *
 * @return {VRA:BlockDevice}
 */
(function (machine, diskId) {
    if(!machine){
        System.error("Machine cannot be null");
        return null;
    }
    var host = machine.host;
    var machineId = machine.id;
    if(!diskId){
        System.error("DiskId cannot be null");
        return null;
    }
    return VraEntitiesFinder.getMachineDisk(host, machineId, diskId);
});
