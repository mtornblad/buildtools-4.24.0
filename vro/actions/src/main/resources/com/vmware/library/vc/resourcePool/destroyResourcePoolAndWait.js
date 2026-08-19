/**
 * Destroy a resource pool and wait on the task. Return true is the resource pool was destroyed, false if not.
 * @param {VC:ResourcePool} resourcePool - The resource pool to destroy
 *
 * @return {void}
 */
(function (resourcePool) {
	var task = System.getModule("com.vmware.library.vc.resourcePool").destroyResourcePool(resourcePool);
	System.getModule("com.vmware.library.vc.basic").vim3WaitTaskEnd(task,false,1);
});
