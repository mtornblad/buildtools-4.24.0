/**
 * Creates a clone of this virtual machine. If the virtual machine is used as a template, this method corresponds to the deploy command.
 * Any % (percent) character used in this name parameter must be escaped, unless it is used to start an escape sequence. Clients may also escape any other characters in this name parameter. 
 * The privilege required on the source virtual machine depends on the source and destination types: 
 * 	- source is virtual machine, destination is virtual machine - VirtualMachine.Provisioning.Clone 
 * 	- source is virtual machine, destination is template - VirtualMachine.Provisioning.CreateTemplateFromVM
 * 	- source is template, destination is virtual machine - VirtualMachine.Provisioning.DeployTemplate 
 * 	- source is template, destination is template - VirtualMachine.Provisioning.CloneTemplate 
 * If customization is requested in the CloneSpec, then the VirtualMachine.Provisioning.Customize privilege must also be held on the source virtual machine.
 * @param {VC:VirtualMachine} vm - The Source Virtual Machine or Template for the Clone Operation
 * @param {VC:VmFolder} vmFolder - The location of the new virtual machine.
 * @param {string} name - The name of the new virtual machine.
 * @param {boolean} powerOn - Specifies whether or not the new VirtualMachine should be powered on after creation.
 * @param {boolean} template - Specifies whether or not the new virtual machine should be marked as a template.
 * @param {VC:Datastore} datastore - The datastore where the virtual machine should be located. If not specified, the current datastore is used.
 * @param {VC:HostSystem} host - The datastore where the virtual machine should be located. If not specified, the current datastore is used.
 * @param {VC:ResourcePool} pool - The resource pool to which this virtual machine should be attached.
 * @param {boolean} thinProvisioned - If true, the VM disk size unused are not reserved on the datastore
 *
 * @return {VC:Task}
 */
(function (vm, vmFolder, name, powerOn, template, datastore, host, pool, thinProvisioned) {

	var transform = null;

	if (thinProvisioned) {
		transform = VcVirtualMachineRelocateTransformation.sparse;
	} else {
		transform = VcVirtualMachineRelocateTransformation.flat;
	}

	if (datastore == null) {
		if (host == null)
			datastore = vm.datastore[0];
		else
			datastore = host.datastore[0];
	}

	relocateSpec = System.getModule("com.vmware.library.vc.vm.spec").getRelocateSpec(datastore,null,host,pool,transform);
	cloneSpec = System.getModule("com.vmware.library.vc.vm.spec").getCloneSpec(null,null,relocateSpec,powerOn,template);

	return vm.cloneVM_Task(vmFolder, name, cloneSpec);
});
