/**
 * Specification for a virtual machine cloning operation. 
 * @param {Any} config - [optional] VirtualMachineConfigSpec: An optional specification of changes to the virtual hardware.
 * @param {Any} customization - [optional] CustomizationSpec: An optional guest operating system customization specification.
 * @param {Any} location - VirtualMachineRelocateSpec: A type of RelocateSpec that specifies the location of resources the newly cloned virtual machine will use
 * @param {boolean} powerOn - Specifies whether the new VirtualMachine should be powered on after creation
 * @param {boolean} template - Specifies whether the new virtual machine should be marked as a template.
 *
 * @return {Any}
 */
(function (config, customization, location, powerOn, template) {

	try {
		var cloneSpec = new VcVirtualMachineCloneSpec();

		affectParam();

		return cloneSpec;
	} catch (ex) {
		throw "Unable to create CloneSpec: " + ex;
	}

	function affectParam() {
		if (config != null)
			cloneSpec.config = config;
		if (customization != null)
			cloneSpec.customization = customization;
		if (location != null)
			cloneSpec.location = location;

		cloneSpec.powerOn = powerOn;
		cloneSpec.template = template;
	}
});
