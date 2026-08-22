/**
 * Attach custom properties to a machine object.
 * @param {VRA:Machine} machine
 * @param {Properties} customProperties
 *
 * @return {VRA:Machine}
 */
(function (machine, customProperties) {
    var updateMachineSpec = new VraUpdateMachineSpecification();

    var keys = customProperties.keys;
    for(var key in keys){
        updateMachineSpec.putCustomPropertiesItem(keys[key], customProperties.get(keys[key]));
    }

    var machineService = machine.host.createInfrastructureClient().createMachineService();
    return machineService.updateMachine(machine, updateMachineSpec);
});
