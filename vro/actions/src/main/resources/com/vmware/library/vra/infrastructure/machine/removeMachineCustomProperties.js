/**
 * Remove Machine custom properties.
 * @param {VRA:Machine} machine
 * @param {Array/string} keys
 *
 * @return {VRA:Machine}
 */
(function (machine, keys) {
    var updateMachineSpec = new VraUpdateMachineSpecification();
    for (var i = 0; i < keys.length; i++) {
        updateMachineSpec.putCustomPropertiesItem(keys[i], null);
    }

    var machineService = machine.host.createInfrastructureClient().createMachineService();
    return machineService.updateMachine(machine, updateMachineSpec);
});
