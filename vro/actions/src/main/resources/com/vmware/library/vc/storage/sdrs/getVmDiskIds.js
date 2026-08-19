/**
 * List all disks names and ids for a virtual machine.
 * @param {VC:VirtualMachine} vm - Virtual machine to retrieve disk ids
 *
 * @return {Array/string}
 */
(function (vm) {
	var ret = new Array();
	var layoutEx = vm.layoutEx;

	System.log(layoutEx.disk);
	for (i in layoutEx.disk) {
		var diskName = '';
		var fileKeys = new Array();
		for (j in layoutEx.disk[i].chain) {
			for (k in layoutEx.disk[i].chain[j].fileKey) {
				fileKeys.push(layoutEx.disk[i].chain[j].fileKey[k]);
			}
		}
		for (j in layoutEx.file) {
			for (k in fileKeys) {
				if (layoutEx.file[j].key == fileKeys[k] && layoutEx.file[j].type == 'diskDescriptor') {
					diskName = layoutEx.file[j].name;
				}
			}
		}
		ret[i] = diskName + ' (' + layoutEx.disk[i].key + ')';
	}
	return ret;
});
