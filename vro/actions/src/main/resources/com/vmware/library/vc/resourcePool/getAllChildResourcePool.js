/**
 * Return all resource pool of the given resource pool
 * @param {VC:ResourcePool} resourcePool
 *
 * @return {Array/VC:ResourcePool}
 */
(function (resourcePool) {
	var result = new Array();

	getRPfromRP(resourcePool);
	return result;


	function getRPfromRP(rp) {
		result = result.concat(rp.resourcePool);
		for (var i in rp.resourcePool) {
			getRPfromRP(rp.resourcePool[i]);
		}
	}
});
