/**
 * The ConfigSpec data object type encapsulates configuration settings when creating or reconfiguring a virtual machine. To support incremental changes, these properties are all optional.
 * Basic Version
 * @param {Array/Any} deviceChange - [optional] Array of VirtualDeviceConfigSpec: Set of virtual devices being modified by the configuration operation.
 * @param {Any} files - [optional] VirtualMachineFileInfo: Information about virtual machine files
 * @param {Any} flags - [optional] VirtualMachineFlagInfo: Additional flags for a virtual machine.
 * @param {number} memoryMB - [optional] Size of a virtual machine's memory, in MB.
 * @param {string} name - [optional] Display name of the virtual machine.
 * @param {number} numCPUs - [optional] Number of virtual processors in a virtual machine.
 *
 * @return {Any}
 */
(function (deviceChange, files, flags, memoryMB, name, numCPUs) {
	try {
		var configSpec = new VcVirtualMachineConfigSpec();
		affectParam();
		return configSpec;
	}
	catch (ex) {
		throw "Unable to create VcVirtualMachineConfigSpec: " + ex;
	}


	function affectParam() {
		configSpec.deviceChange = deviceChange;
		configSpec.files = files;
		configSpec.flags = flags;
		configSpec.memoryMB = memoryMB;
		configSpec.name = name;
		configSpec.numCPUs = numCPUs;
	}
});
