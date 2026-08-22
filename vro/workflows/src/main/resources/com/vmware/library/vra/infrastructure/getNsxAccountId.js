/**
 * Get NSX manager id based on the given NSX-T/NSX-V cloud account.
 * @param {VRA:CloudAccountNsxT} nsxt - NsxT cloud account
 * @param {VRA:CloudAccountNsxV} nsxv - NsxV cloud account
 * @param {string} type
 *
 * @return {string}
 */
(function (nsxt, nsxv, type) {
	if (!nsxv && !nsxt) {
	 return "";
	}
	if (type == "NSX-T" && nsxt) {
	 return nsxt.id;
	}
	if (type == "NSX-V" && nsxv) {
	 return nsxv.id;
	}
	return "";
});
