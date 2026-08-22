/**
 * Returns a property of particular active record instance
 * @param {SQL:ActiveRecord} source - An active record instance
 * @param {string} property - An instance property
 *
 * @return {Date}
 */
(function (source, property) {
	return source != null ? source.getProperty(property) : null;
});
