/**
 * Return the Available Size on a Datastore in MB.
 * @param {VC:Datastore} datastore
 *
 * @return {number}
 */
(function (datastore) {
	return datastore.summary.freeSpace / 1024 / 1024;
});
