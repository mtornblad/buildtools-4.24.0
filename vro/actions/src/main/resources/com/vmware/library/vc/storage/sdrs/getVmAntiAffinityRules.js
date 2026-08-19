/**
 * List names of VM anti-affinity rules for a datastore cluster.
 * @param {VC:StoragePod} storagePod - Datastore cluster
 *
 * @return {Array/string}
 */
(function (storagePod) {
	var rules = storagePod.podStorageDrsEntry.storageDrsConfig.podConfig.rule;
	var ret = new Array();
	for (var i in rules) {
		ret.push(rules[i].name);
	}
	return ret;
});
