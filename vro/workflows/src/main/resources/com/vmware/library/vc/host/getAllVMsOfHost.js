/**
 * Return all the virtual machine in a host system
 * 
 * @param {VC:HostSystem} host
 *
 * @return {Array/VC:VirtualMachine}
 */
(function (host) {
	if(!host){
		throw "UndefinedParameter: host mandatory input is not defined.";
	}
	return host.vm;
});
