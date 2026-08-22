/**
 * 
 * 		The Specification data object type contains information required to customize a virtual machine when deploying it or migrating it to a new host. 
 * @param {Any} globalIPSettings - VimCustomizationGlobalIPSettings: Global IP settings constitute the IP settings that are not specific to a particular virtual network adapter.
 * @param {Any} identity - VimCustomizationIdentitySettings: Network identity and settings, similar to Microsoft's Sysprep tool. This is a Sysprep, LinuxPrep, or SysprepText object.
 * @param {Array/Any} nicSettingMap - [Optional] Array of VimCustomizationAdapterMapping: IP settings that are specific to a particular virtual network adapter.
 * @param {Any} options - [Optional] VimCustomizationOptions: Optional operations (either LinuxOptions or WinOptions).
 *
 * @return {Any}
 */
(function (globalIPSettings, identity, nicSettingMap, options) {
	var customSpec
	try {
		customSpec = new VcCustomizationSpec();
		affectParams();
		return customSpec;
	}
	catch (ex) {
		throw "Unable to create VcCustomizationSpec: " + ex;
	}

	function affectParams() {
		if (globalIPSettings) customSpec.globalIPSettings = globalIPSettings;
		if (identity) customSpec.identity = identity;
		if (nicSettingMap) customSpec.nicSettingMap = nicSettingMap;
		if (options) customSpec.options = options;
	}
});
