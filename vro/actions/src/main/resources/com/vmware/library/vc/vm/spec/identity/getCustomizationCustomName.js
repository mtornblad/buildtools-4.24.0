/**
 * Specifies that the VirtualCenter server will launch an external application to generate the (hostname/IP). The command line for this application must be specified in the server configuration file (vpxd.cfg) in the vpxd/name-ip-generator key. 
 * @param {string} argument - [Optional] Argument that is passed to the utility for this IP address. The meaning of this field is user-defined in the script.
 *
 * @return {Any}
 */
(function (argument) {
	return new VcCustomizationCustomName(argument);
});
