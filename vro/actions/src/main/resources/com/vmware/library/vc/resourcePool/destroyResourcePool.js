/**
 * Destroy a resource pool. Return the task created by this action. Wait on the task to end to be sure the resource pool is well renamed
 * @param {VC:ResourcePool} resourcePool - The resource pool to destroy
 *
 * @return {VC:Task}
 */
(function (resourcePool) {
	return resourcePool.destroy_Task();
});
