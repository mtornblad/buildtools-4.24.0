/**
 * This is the Linux counterpart to the Windows Sysprep object. LinuxPrep contains machine-wide settings that identify a Linux machine in the same way that the Sysprep type identifies a Windows machine. 
 * @param {string} domain - The fully qualified domain name.
 * @param {Any} hostName - The network host name of the (Linux) virtual machine.
 *
 * @return {Any}
 */
(function (domain, hostName) {
	var linuxPrep;
	try {
		linuxPrep = new VcCustomizationLinuxPrep();
		affectParams();
		return linuxPrep;
	}
	catch (ex) {
		throw "Unable to create VcCustomizationLinuxPrep: " + ex;
	}

	function affectParams() {
		linuxPrep.domain = domain;
		linuxPrep.hostName = hostName;
	}
});
