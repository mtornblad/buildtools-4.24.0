/**
 * @param {VCFA:Host} vcfaHost
 * @param {string} namespace
 *
 * @return {Array/string}
 */
(function (vcfaHost, namespace) {
	var clusters = System.getModule("se.ts.vks").getVksClusters(vcfaHost,namespace);
	return clusters.keys.map(k => clusters.get(k));
});
