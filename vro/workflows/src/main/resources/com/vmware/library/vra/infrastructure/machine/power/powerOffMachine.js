/**
 * Power Off for given machine object.
 * @param {VRA:Machine} machine
 *
 * @return {VRA:RequestTracker}
 */
(function (machine) {
	var host = machine.host;
	var machineId = machine.id;

	var client = host.createInfrastructureClient().createMachineService();
	return client.powerOff(machineId);
});
