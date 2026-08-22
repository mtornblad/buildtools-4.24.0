/**
 * @return {VCFA:Host}
 * @tag VCFAHost
 */
(function () {
	var host = System.getModule("se.ts").getConfigurationElementAttributeValue("/TS", "hosts", "sharedVCFAHost");
	System.log('Using shared VCFAHost '+ host.displayName);
	return host;
});
