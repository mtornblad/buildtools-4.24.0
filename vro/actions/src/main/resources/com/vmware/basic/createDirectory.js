/**
 * Deprecated. Create a directory structure on the VCF Operations Orchestrator server.
 * @param {Path} directory
 *
 * @return {void}
 */
(function (directory) {
	var file = new File(directory) ;
	if (!file.exists) {
		System.log("Creating directory : '" + directory + "'");
		file.createDirectory() ;
		System.log("Directory '" + directory + "' created.") ;
	}
});
