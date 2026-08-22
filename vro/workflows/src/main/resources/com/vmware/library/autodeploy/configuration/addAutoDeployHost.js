/**
 * Adds an Auto Deploy host.
 * @param {VC:SdkConnection} vcHost - vCenter Server SDK connection
 *
 * @return {AutoDeploy:AutoDeploy}
 */
(function (vcHost) {
	if (vcHost == null) {
		throw "VC SdkConnection can not be null!";
	}
	var adHost = autoDeployManager.addAutoDeployHost(vcHost.name);
	System.log("AutoDeploy host successfully  added for: " + vcHost.name);
	return adHost;
});
