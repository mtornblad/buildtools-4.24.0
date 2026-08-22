/**
 * Get allowed key sizes for each cryptography algorithm.
 * @param {string} algorithm
 *
 * @return {Array/number}
 */
(function (algorithm) {
	if (algorithm == 'rsa') {
		return [1024, 2048, 3072, 4096, 8192];
	} else if (algorithm == 'dsa') {
		return [1024, 2048, 3072];
	} else if (algorithm == 'ecdsa') {
		return [256, 384, 521];
	}
});
