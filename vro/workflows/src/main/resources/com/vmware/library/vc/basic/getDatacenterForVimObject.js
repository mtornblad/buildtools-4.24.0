/**
 * Return the Datacenter for any Vim object.
 * Return null if not in a datacenter (Datacenter folder)
 * @param {Any} object
 *
 * @return {VC:Datacenter}
 */
(function (object) {
	var parent = object;

	while (parent != null && ! (parent instanceof VcDatacenter)) {
		parent = parent.parent;
	}
	return parent;
});
