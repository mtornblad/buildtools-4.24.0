/**
 * Define Data object type to associate a virtual network adapter with its IP settings. 
 * @param {Any} adapter - VimCustomizationIPSettings: The IP settings for the associated virtual network adapter.
 * @param {string} macAddress - [Optional] The MAC address of a network adapter being customized. If it is not included, the customization process maps the settings from the virtual machine's network adapters, in PCI slot order.
 *
 * @return {Any}
 */
(function (adapter, macAddress) {
	try {
		var mapping = new VcCustomizationAdapterMapping();
		mapping.adapter = adapter;
		if (macAddress != null && macAddress != "")
			mapping.macAddress = macAddress;
		return mapping;
	}
	catch (ex) {
		throw "Unable to create VcCustomizationAdapterMapping: " + ex;
	}
});
