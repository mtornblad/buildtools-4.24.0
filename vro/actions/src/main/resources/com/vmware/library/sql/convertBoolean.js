/**
 * Converts boolean value to string by the following rule:
 * 	- true --> 'YES'
 * 	- false --> 'NO'
 * 	- null --> ''
 * @param {string} bool - A string that represents a boolean value
 *
 * @return {string}
 */
(function (bool) {
	return SQLDatabaseManager.convertBooleanForPresentation(bool);
});
