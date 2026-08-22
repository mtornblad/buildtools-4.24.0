/**
 * Set a default key size for given algorithm.
 * @param {string} algorithm
 *
 * @return {number}
 */
(function (algorithm) {
	if (algorithm == 'rsa') {
		return 2048;
	} else if (algorithm == 'dsa') {
		return 1024;
	} else if (algorithm == 'ecdsa') {
		return 521;
	}
});
