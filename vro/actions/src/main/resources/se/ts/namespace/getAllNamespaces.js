/**
 * @return {Array/string}
 * @tag namespace
 */
(function () {

	var host = System.getModule("se.ts.test").getSharedVcfaHost();
	var cciSService = new VCFACciService(host);
	var names = cciSService.allSupervisorNamespaces.map(x => x.name);
	return names;
});
