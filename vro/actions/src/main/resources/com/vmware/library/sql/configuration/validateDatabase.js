/**
 * Validates the state of a database already added to the inventory
 * @param {SQL:Database} database - A database object
 *
 * @return {void}
 */
(function (database) {
	try  {
	 	SQLDatabaseManager.validateDatabase(database);
		System.log( "Connection to database successful" );
	}
	catch( ex )  {
		throw "Validation failure (Reason: " + ex + ")";
	}
});
