/**
 * Return properties with the name of snapshot as key and vc object VirtualMachineSnapshot as value. It is used to get the snapshot VC Object when searching information on the snapshot from the datastorebrowser which return the name of the snapshot but not the object.
 * @return {Properties}
 */
(function () {
	var vms = VcPlugin.getAllVirtualMachines();
	var snapshotProperties = new Properties();

	for(i in vms){
		var vm = vms[i];
		if(vm.runtime.connectionState.value=="connected" && !vm.config.template){
			var vmLayout = vm.layoutEx;
			if(vmLayout!=null){
				var layoutFiles = vmLayout.file;
				var layoutSnapshots = vmLayout.snapshot;
				for(l in layoutSnapshots){
					var layoutSnapshot = layoutSnapshots[l];
					var dataKey = layoutSnapshot.dataKey;
					for(m in layoutFiles){
						if(layoutFiles[m].key==dataKey){
							snapshotProperties.put(layoutFiles[m].name,VcPlugin.convertToVimManagedObject(vm,layoutSnapshot.key));
							//System.log("Name : " +layoutFiles[m].name + " - Size : " + layoutFiles[m].size);
						}
					}
				}
			}
		}
	}
	return snapshotProperties;
});
