/**
 * Converts XML as String into a JSON Java Script object.
 * @param {string} xml - XML string that chould be converted to JSON
 *
 * @return {Any}
 */
(function (xml) {
	return eval('('+RESTUtils.xml2json(xml)+')');
});
