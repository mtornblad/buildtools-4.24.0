/**
 * Checks if the vCenter Server API version is compatible with a certain version. For example, isAPICompatible("5.0") will return true if the vCenter Server API version is 5.0 or above; otherwise - false.
 * @param {VC:HostSystem} host - The VC SDK Connection object.
 * @param {string} requiredVersion - The version against we want to check the API compatability.
 *
 * @return {boolean}
 */
(function (host, requiredVersion) {
	var aboutInfo = host.sdkConnection.aboutInfo;

	if(!aboutInfo) {
		// In case of vSphere API 4.0
		aboutInfo = host.sdkConnection.about;
	}

	var apiVersion = aboutInfo.apiVersion;
	System.log("vCenter Server API version " + apiVersion);

	var apiVersionArray = apiVersion.split('.');
	var requiredVersionArray = requiredVersion.split('.');

	for (var i=0; i < requiredVersionArray.length; i++) {
		if( i < apiVersionArray.length ) {
			if (parseInt(requiredVersionArray[i], 10) > parseInt(apiVersionArray[i], 10) ) {
				return false;
			}
		} else {
			break;
		}
	}

	return true;
});
