/**
 * @param {string} key
 * @param {ConfigurationElement} configEl
 *
 * @return {Any}
 */
(function (key, configEl) {
	return configEl.getAttributeWithKey(key).value;
});
