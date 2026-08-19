/**
 * @param {string} namespace - (Optional) Namespace
 *
 * @return {Array/string}
 */
(function (namespace) {
	var vcfaHost = System.getModule("se.ts.vcfa").getPerUserVcfaHost();
	return System.getModule("se.ts.vks").getVksClusterNames(vcfaHost,namespace);
});
