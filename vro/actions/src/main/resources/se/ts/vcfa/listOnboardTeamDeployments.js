/**
 * @param {string} projectId - (Optional) Project Id
 *
 * @return {Properties}
 */
(function (projectId) {
	var vcfaHost = System.getModule("se.ts.vcfa").getSharedVcfaHost();
	return System.getModule("se.ts.vcfa").listDeployments(vcfaHost, "a2f27051-771f-4878-bc49-dbfbc0d08779");
});
