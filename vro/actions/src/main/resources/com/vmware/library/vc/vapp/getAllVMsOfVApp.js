/**
 * Return all the virtual machine in a vapp
 * @param {VC:VirtualApp} vapp
 *
 * @return {Array/VC:VirtualMachine}
 */
(function (vapp) {
	if(!vapp){
		throw "UndefinedParameter: vapp mandatory input is not defined.";
	}
	return vapp.vm;
});
