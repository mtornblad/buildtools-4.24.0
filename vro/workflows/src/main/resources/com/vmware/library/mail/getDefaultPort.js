/**
 * @param {string} protocol
 * @param {boolean} useSSL
 *
 * @return {number}
 */
(function (protocol, useSSL) {
	if (protocol == "imap") {
		return useSSL ? 993 : 143;
	} else if (protocol == "pop3") {
		return useSSL ? 995 : 110;
	} else {
		System.log("Unsupported protocol: " + protocol);
		throw "Unsupported protocol";
	}
});
