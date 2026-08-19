/**
 * Returns an Auto Deploy URI for a vCenter Server SDK connection.
 * @param {VC:SdkConnection} vcHost - vCenter Server SDK connection
 *
 * @return {string}
 */
(function (vcHost) {
	if (vcHost == null) {
		throw "VC SdkConnection can not be null!";
	}
	System.log("Getting AutoDeploy host URI for VC URI: " + vcHost.name);
	return autoDeployManager.findAutoDeployHostUri(vcHost.name);
});
