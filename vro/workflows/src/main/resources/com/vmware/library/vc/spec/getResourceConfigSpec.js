/**
 * Return a VimResourceConfigSpec
 * @param {string} changeVersion - [Optional] The changeVersion is a unique identifier for a given version of the configuration. Each change to the configuration will update this value. This is typically implemented as an ever increasing count or a time-stamp. However, a client should always treat this as an opaque string.
 * @param {Any} cpuAllocation - VimResourceAllocationInfo: Resource allocation for CPU.
 * @param {Any} entity - [Optional] Reference to the entity with this resource specification: either a VirtualMachine or a ResourcePool.
 * @param {Date} lastModified - [Optional] Timestamp when the resources were last modified. This is ignored when the object is used to update a configuration.
 * @param {Any} memoryAllocation - VimResourceAllocationInfo: Resource allocation for memory.
 *
 * @return {Any}
 */
(function (changeVersion, cpuAllocation, entity, lastModified, memoryAllocation) {
	var result = new VcResourceConfigSpec();
	if (cpuAllocation == null) throw "ReferenceError: cpuAllocation cannot be null";
	if (memoryAllocation == null) throw "ReferenceError: memoryAllocation cannot be null";

	if (changeVersion != null && changeVersion != "")
		result.changeVersion = changeVersion;
	result.cpuAllocation = cpuAllocation;
	if (entity != null)
		result.entity = entity;
	if (lastModified != null)
		result.lastModified = lastModified;
	result.memoryAllocation = memoryAllocation;

	return result;
});
