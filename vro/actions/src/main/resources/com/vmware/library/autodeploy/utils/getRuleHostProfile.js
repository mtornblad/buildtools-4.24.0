/**
 * Gets host profile for a specific rule.
 * 
 * @param {AutoDeploy:DeployRule} rule - Rule whose host profile is retrieved.
 *
 * @return {AutoDeploy:ADHostProfile}
 */
(function (rule) {
	if (rule == null) {
		return null;
	}
	var serverUri = rule.getHostUri();
	System.log("Server URI: " + serverUri);
	var adHost = autoDeployManager.getAutoDeploy(serverUri);
	System.log("Host Profile URI: " + rule.hostProfile);
	if (rule.hostProfile == null || rule.hostProfile == "") {
		return null;
	}
	var hostProfile = adHost.getHostProfile(rule.hostProfile);
	System.log("Found Host profile: " + hostProfile);
	return hostProfile;
});
