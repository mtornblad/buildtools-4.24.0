/**
 * Get all snapshots for a vm
 * @param {VC:VirtualMachine} vm
 *
 * @return {Array/VC:VirtualMachineSnapshot}
 */
(function (vm) {
	var snapshots = new Array();
	if(vm.snapshot){
		var snapshotTrees = vm.snapshot.rootSnapshotList;
		for (i in snapshotTrees){
			getSnapshotsOfVM(snapshotTrees[i]);
		}
	}
	return snapshots;


	function getSnapshotsOfVM(tree) {
		snapshots.push(tree.snapshot);
		var trees = tree.childSnapshotList;
		if (trees != null) {
			for (index in trees) {
				if (trees[index] != null)
					getSnapshotsOfVM(trees[index]);
			}
		}
	}

});
