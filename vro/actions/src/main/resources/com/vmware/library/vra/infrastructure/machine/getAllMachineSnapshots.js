/**
 * Get All Machine Snapshots for a given Machine Object.
 * @param {VRA:Machine} machine
 *
 * @return {Array/VRA:Snapshot}
 */
(function (machine) {
    if(!machine){
        System.error("Machine cannot be null");
        return null;
    }
    var host = machine.host;
    var machineId = machine.id;
    return VraEntitiesFinder.getMachineSnapshots(host, machineId);
});
