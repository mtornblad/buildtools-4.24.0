/**
 * Define IP settings for a virtual network adapter. 
 * @param {string} dnsDomain - [Optional] A DNS domain suffix such as dunes.ch.
 * @param {Array/string} dnsServerList - [Optional] A list of server IP addresses to use for DNS lookup in a Windows guest operating system.
 * @param {Array/string} gateway - [Optional] List of gateways, in order of preference.
 * @param {Any} ip - VimCustomizationIpGenerator: Specification to obtain a unique IP address for this virtual network adapter.
 * @param {VC:CustomizationNetBIOSMode} netBIOS - [Optional] NetBIOS setting for Windows.
 * @param {string} primaryWINS - [Optional] The IP address of the primary WINS server. This property is ignored for Linux guest operating systems.
 * @param {string} secondaryWINS - [Optional] The IP address of the secondary WINS server. This property is ignored for Linux guest operating systems.
 * @param {string} subnetMask - [Optional] Subnet mask for this virtual network adapter.
 *
 * @return {Any}
 */
(function (dnsDomain, dnsServerList, gateway, ip, netBIOS, primaryWINS, secondaryWINS, subnetMask) {
	var ipSettings;
	ipSettings = new VcCustomizationIPSettings();
	affectParams();
	return ipSettings;

	function affectParams() {
		ipSettings.dnsDomain = dnsDomain;
		ipSettings.dnsServerList = dnsServerList;
		ipSettings.gateway = gateway;
		ipSettings.ip = ip;
		if (netBIOS != null)
			ipSettings.netBIOS = VcCustomizationNetBIOSMode.fromString(netBIOS.name) ;
		ipSettings.primaryWINS = primaryWINS;
		ipSettings.secondaryWINS = secondaryWINS;
		ipSettings.subnetMask = subnetMask;
	}
});
