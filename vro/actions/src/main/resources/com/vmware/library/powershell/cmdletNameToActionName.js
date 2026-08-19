/**
 * @param {string} cmdletName
 *
 * @return {string}
 */
(function (cmdletName) {
	var result = cmdletName.charAt(0).toLowerCase()
	result += cmdletName.substring(1).replace('-', '');

	return result
});
