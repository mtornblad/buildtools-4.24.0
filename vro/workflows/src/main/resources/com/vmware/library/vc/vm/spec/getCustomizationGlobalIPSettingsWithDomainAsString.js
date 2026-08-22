/**
 * A collection of global IP settings for a virtual network adapter. In Linux, DNS server settings are global. The settings can either be statically set or supplied by a DHCP server. 
 * @param {Array/string} dnsServerList - [Optional] List of DNS servers, for a virtual network adapter with a static IP address
 * @param {string} dnsSuffix - [Optional] List of name resolution suffixes for the virtual network adapter
 *
 * @return {Any}
 */
(function (dnsServerList, dnsSuffix) {
	var globalIPSettings = new VcCustomizationGlobalIPSettings();
	globalIPSettings.dnsServerList = dnsServerList;
	var dnsSuffixList = new Array();
	dnsSuffixList.push(dnsSuffix);
	globalIPSettings.dnsSuffixList = dnsSuffixList;
	return globalIPSettings;
});
