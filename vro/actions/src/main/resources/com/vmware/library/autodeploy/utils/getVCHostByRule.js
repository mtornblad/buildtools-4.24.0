/**
 * Gets vCenter Server host (SDKConnection) using a specific deploy rule.
 * @param {AutoDeploy:DeployRule} rule - Rule used to find the associated vCenter Server host.
 *
 * @return {VC:SdkConnection}
 */
(function (rule) {
	if (rule == null) {
		return null;
	}
	var serverUri = rule.getHostUri();
	System.log("Server URI: " + serverUri);
	var adHost = autoDeployManager.getAutoDeploy(serverUri);
	// Get VC Host associated with a specific Auto Deploy host
	if (adHost == null) {
		return null;
	}
	var sdkConnections = VcPlugin.allSdkConnections;
	for(i in sdkConnections) {
		if (sdkConnections[i].name.equals(adHost.name)){
			return sdkConnections[i];
		}
	}
});
