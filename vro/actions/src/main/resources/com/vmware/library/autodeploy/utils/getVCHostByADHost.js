/**
 * Gets a vCenter Server host (SDKConnection) associated with a specific Auto Deploy host.
 * @param {AutoDeploy:AutoDeploy} adHost - Auto Deploy used to retrieve the associated vCenter Server host.
 *
 * @return {VC:SdkConnection}
 */
(function (adHost) {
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
