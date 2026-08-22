/**
 * @param {Array/string} ipAddresses
 *
 * @return {boolean}
 */
(function (ipAddresses) {
	if (ipAddresses == null) {
		return false;
	}

	for (i in ipAddresses) {
		index = ipAddresses[i].lastIndexOf('/');
		if (index == -1) {
			return false;
		}

	 	ip = ipAddresses[i].substring(0, index);
		if (ip == null || !(new URL().isValidIPv6Address(ip))) {
			return false;
		}
		
		ipPrefix = ipAddresses[i].substring(index + 1);
		if (ipPrefix == null || !(ipPrefix > 0 && ipPrefix <= 128)) {
			return false;
		}
	}
	return true;
});
