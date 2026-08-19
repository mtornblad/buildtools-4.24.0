/**
 * Rename a resource pool. Return the task created by this action. Wait on the task to end to be sure the resource pool is well renamed
 * @param {VC:ResourcePool} resourcePool - The resource pool to rename
 * @param {string} newName - The new name for the resource pool
 *
 * @return {VC:Task}
 */
(function (resourcePool, newName) {
	return resourcePool.rename_Task(newName);
});
