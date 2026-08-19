/**
 * This data object type provides information for backing a virtual serial port with a pipe. A pipe enables you to set up the virtual serial port to connect to an application on the host computer. This is useful, for example, if you want to use an application on the host to capture debugging information sent from the virtual machine's serial port. 
 * @param {string} pipeName - Pipe name for the host pipe used in this backing.
 * @param {string} endpoint - This defines the type of endpoint used for this side of the pipe backing. Valid values are client or server.
 * @param {boolean} noRxLoss - [Optional] When devices are backed with a pipe, this feature attempts to optimize data transfer by using the "no receive loss" option. If the option is supported (as determined in the VirtualSerialPortOptionPipeBackingOption data object type), then there is no data loss when data is received from the application.
 *
 * @return {Any}
 */
(function (pipeName, endpoint, noRxLoss) {
	if (pipeName == null) throw "ReferenceError: pipeName cannot be null";
	if (endpoint == null) throw "ReferenceError: endpoint cannot be null";
	var backing = new VcVirtualSerialPortPipeBackingInfo();
	backing.pipeName = pipeName;
	backing.endpoint = endpoint;
	if (noRxLoss != null)
		backing.noRxLoss = noRxLoss;
	return backing;
});
