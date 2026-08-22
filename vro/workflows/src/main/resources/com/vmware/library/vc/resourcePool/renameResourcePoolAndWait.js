/**
 * Rename a resource pool and wait on the task. return true is the resource pool was renamed, false if not.
 * @param {VC:ResourcePool} resourcePool - The resource pool to rename
 * @param {string} newName - The new name for the resource pool
 *
 * @return {void}
 */
(function (resourcePool, newName) {
	var task = System.getModule("com.vmware.library.vc.resourcePool").renameResourcePool(resourcePool,newName);
	System.getModule("com.vmware.library.vc.basic").vim3WaitTaskEnd(task,false,1);
});
