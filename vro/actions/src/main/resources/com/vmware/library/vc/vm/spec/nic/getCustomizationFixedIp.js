/**
 * Use a static IP Address for the virtual network adapter. 
 * @param {string} ipAddress - A Fixed valid IP Address
 *
 * @return {Any}
 */
(function (ipAddress) {
	var fixedIp = new VcCustomizationFixedIp();
	fixedIp.ipAddress = ipAddress;
	return fixedIp;
});
