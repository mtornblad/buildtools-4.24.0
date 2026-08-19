/**
 * Specification for moving or copying a virtual machine to a different datastore or host. 
 * @param {VC:Datastore} datastore - [optional] The datastore where the virtual machine should be located. If not specified, the current datastore is used
 * @param {Array/Any} disk - [optional] Array of VirtualMachineRelocateSpecDiskLocator: An optional list that allows specifying the datastore location for each virtual disk.
 * @param {VC:HostSystem} host - [optional] The target host for the virtual machine.
 * @param {VC:ResourcePool} pool - [optional] The resource pool to which this virtual machine should be attached.
 * @param {VC:VirtualMachineRelocateTransformation} transform - [optional] Transformation to perform on the disks.
 *
 * @return {Any}
 */
(function (datastore, disk, host, pool, transform) {

	try {
		var relocateSpec = new VcVirtualMachineRelocateSpec();

		if (pool == null && host != null)
			pool = host.parent.resourcePool;

		affectParams();

		return relocateSpec;
	} catch (ex) {
		throw "Unable to create VcVirtualMachineRelocateSpec: " + ex;
	}

	function affectParams() {
		if (datastore != null)
			relocateSpec.datastore = datastore.reference;
		if (disk != null && disk.length > 0) 
			relocateSpec.disk = disk;
		if (host != null)
			relocateSpec.host = host.reference;
		if (pool != null)
			relocateSpec.pool = pool.reference;
		if (transform != null)
			relocateSpec.transform = VcVirtualMachineRelocateTransformation.fromString(transform.name);
	}
});
