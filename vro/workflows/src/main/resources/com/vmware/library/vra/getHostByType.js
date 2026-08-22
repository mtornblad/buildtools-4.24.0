/**
 * @param {string} connectionType
 *
 * @return {Array/VRA:Host}
 */
(function (connectionType) {
	return VraHostManager.findHostsByType(connectionType);
});
