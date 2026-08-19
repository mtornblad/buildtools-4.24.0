/**
 * Get Machine Snapshot By Machine and Snapshot Id.
 * @param {VRA:Machine} machine
 * @param {string} snapshotId
 *
 * @return {VRA:Snapshot}
 */
(function (machine, snapshotId) {
    if(!machine){
        System.error("Machine cannot be null");
        return null;
    }
    var host = machine.host;
    var machineId = machine.id;
    if(!snapshotId){
        System.error("Snapshot Id cannot be null");
        return null;
    }
    return VraEntitiesFinder.getMachineSnapshot(host, machineId, snapshotId);
});
