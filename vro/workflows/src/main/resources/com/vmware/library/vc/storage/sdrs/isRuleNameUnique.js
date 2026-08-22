/**
 * Checks if virtual machine anti-affinity rule name is unique in scheduler rules
 * @param {string} name - Rule name to check
 * @param {VC:StoragePod} storagePod - Datastore cluster to check rules
 *
 * @return {string}
 */
(function (name, storagePod) {
	var rules = storagePod.podStorageDrsEntry.storageDrsConfig.podConfig.rule;

	for (var i in rules) {
		if (rules[i].name == name) {
			return 'Rule with name ' + name + ' already exists';
		}
	}

	return null;
});
