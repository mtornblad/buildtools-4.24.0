/**
 * The ConfigSpec data object type encapsulates configuration settings when creating or reconfiguring a virtual machine. To support incremental changes, these properties are all optional. 
 * @param {string} annotation - [optional] User-provided description of the virtual machine.
 * @param {string} changeVersion - [optional] If specified, the changes are only applied if the current changeVersion matches the specified changeVersion
 * @param {Any} consolePreferences - [optional] VirtualMachineConsolePreferences: Legacy console viewer preferences that are used with power operations
 * @param {Any} cpuAffinity - [optional] VirtualMachineAffinityInfo: Affinity settings for CPU.
 * @param {Any} cpuAllocation - [optional] ResourceAllocationInfo: Resource limits for CPU.
 * @param {Array/Any} cpuFeatureMask - [optional] Array of VirtualMachineCpuIdInfoSpec: Specifies the CPU feature compatibility masks
 * @param {Array/Any} deviceChange - [optional] Array of VirtualDeviceConfigSpec: Set of virtual devices being modified by the configuration operation.
 * @param {Array/Any} extraConfig - [optional] Array of OptionValue: Additional configuration information for the virtual machine.
 * @param {Any} files - [optional] VirtualMachineFileInfo: Information about virtual machine files
 * @param {Any} flags - [optional] VirtualMachineFlagInfo: Additional flags for a virtual machine.
 * @param {string} guestId - [optional] Short guest operating system identifier
 * @param {string} locationId - [optional] 128-bit hash based on the virtual machine's configuration file location and the UUID of the host assigned to run the virtual machine.
 * @param {Any} memoryAffinity - [optional] VirtualMachineAffinityInfo: Affinity settings for memory
 * @param {Any} memoryAllocation - [optional] ResourceAllocationInfo: Resource limits for memory.
 * @param {number} memoryMB - [optional] Size of a virtual machine's memory, in MB.
 * @param {string} name - [optional] Display name of the virtual machine.
 * @param {Any} networkShaper - [optional] VirtualMachineNetworkShaperInfo: Resource limits for network.
 * @param {number} numCPUs - [optional] Number of virtual processors in a virtual machine.
 * @param {Any} powerOpInfo - [optional] VirtualMachineDefaultPowerOpInfo: Configuration for default power operations.
 * @param {Any} tools - [optional] ToolsConfigInfo: Configuration of VMware Tools running in the guest operating system.
 * @param {string} uuid - [optional] 128-bit SMBIOS UUID of a virtual machine represented as a hexadecimal string in "12345678-abcd-1234-cdef-123456789abc" format.
 * @param {string} version - [optional] The version string for this virtual machine
 *
 * @return {Any}
 */
(function (annotation, changeVersion, consolePreferences, cpuAffinity, cpuAllocation, cpuFeatureMask, deviceChange, extraConfig, files, flags, guestId, locationId, memoryAffinity, memoryAllocation, memoryMB, name, networkShaper, numCPUs, powerOpInfo, tools, uuid, version) {
	try {
		var configSpec = new VcVirtualMachineConfigSpec();
		affectParam();
		return configSpec;
	}
	catch (ex) {
		throw "Unable to create VcVirtualMachineConfigSpec: " + ex;
	}


	function affectParam() {
		configSpec.annotation = annotation;
		configSpec.changeVersion = changeVersion;
		configSpec.consolePreferences = consolePreferences;
		configSpec.cpuAffinity = cpuAffinity;
		configSpec.cpuAllocation = cpuAllocation;
		configSpec.cpuFeatureMask = cpuFeatureMask;
		configSpec.deviceChange = deviceChange;
		configSpec.extraConfig = extraConfig;
		configSpec.files = files;
		configSpec.flags = flags;
		configSpec.guestId = guestId;
		configSpec.locationId = locationId;
		configSpec.memoryAffinity = memoryAffinity;
		configSpec.memoryAllocation = memoryAllocation;
		configSpec.memoryMB = memoryMB;
		configSpec.name = name;
		configSpec.networkShaper = networkShaper;
		configSpec.numCPUs = numCPUs;
		configSpec.powerOpInfo = powerOpInfo;
		configSpec.tools = tools;
		configSpec.uuid = uuid;
		configSpec.version = version;
	}
});
