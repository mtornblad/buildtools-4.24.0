/**
 * Checks that the given email address list does not contain any null or empty string.
 * @param {Array/string} list
 *
 * @return {string}
 */
(function (list) {
	var ERR_MSG = "Address list contains an empty address";

	if ( list == null ) 
		return ERR_MSG;

	for ( i=0; i<list.length; i++ ){
		if ( list[i] == null || list[i] == "" )
			return ERR_MSG;
	}
	return "";
});
