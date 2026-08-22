/**
 * @param {string} name
 *
 * @return {number}
 */
(function (name) {
	var opt = ConfigurationManager.getPluginOptions()
	return opt[name];
});
