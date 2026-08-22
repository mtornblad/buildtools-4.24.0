/**
 * Create a new Rescource Pool with default CPU and momory allocation (disabled). Returns the new ResourcePool, null if any error.
 * @param {Any} cluster - The parent cluster/compute resource of the new Resource Pool
 * @param {string} name - Name of the new Resource Pool
 *
 * @return {VC:ResourcePool}
 */
(function (cluster, name) {
	return System.getModule("com.vmware.library.vc.resourcePool").createResourcePool(cluster.resourcePool,name);
});
