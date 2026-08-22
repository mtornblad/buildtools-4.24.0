/**
 * Return all VMs of a Datastore
 * @param {VC:Datastore} datastore
 *
 * @return {Array/VC:VirtualMachine}
 */
(function (datastore) {
	if(!datastore){
		throw "UndefinedParameter: datastore mandatory input is not defined.";
	}
	return datastore.vm;
});
