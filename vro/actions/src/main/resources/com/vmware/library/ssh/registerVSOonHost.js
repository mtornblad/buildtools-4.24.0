/**
 * Upload and register VCF Operations Orchestrator server public key to the target user@host.
 * This will enable future connections to use public key authentication instead of password authentication for this user.
 * @param {string} host - Host name of target host
 * @param {string} username - username
 * @param {SecureString} password - password
 * @param {Path} localPath - File where file is  locally stored
 * @param {string} remotePath - Temporary location of the public key file
 *
 * @return {void}
 */
(function (host, username, password, localPath, remotePath) {
	try {
		// New SSH session
		var session = new SSHSession(host, username) ;

		// Connect with password
		session.connectWithPassword(password);

		// upload pub key file
		var errorCode = session.putFile(localPath+".pub",remotePath);

		if ( errorCode != 0 )  {
			session.disconnect();
			throw "Registration of VCF Operations Orchestrator server public key on '"+host+"' for user '"+username+"' failed (file transfer):"  + session.getError();
		}

		// Register the public key for this user
		var fullRemoteFile = remotePath+"/"+System.getModule("com.vmware.basic").getFileName(localPath)+".pub";
		var cmd = "cd ; mkdir -p .ssh ; cat "+ fullRemoteFile + " >> ~/.ssh/authorized_keys ; rm -f "+fullRemoteFile;
		System.log("Executing: '"+cmd+"'");
		session.executeCommand( cmd, true );
		var error = session.getError();
		session.disconnect();

		if ( error != null  &&  error.equals("") == false )  {
			throw "Registration of VCF Operations Orchestrator server public key on '"+host+"' for user '"+username+"' failed (cmd):"  + error;
		}

		System.log( "Registration of VCF Operations Orchestrator server public key completed on '"+host+"' for user '"+username+"'" );
	} catch (ex) {
		throw "Registration of VCF Operations Orchestrator server public key on '"+host+"' for user '"+username+"' failed."  + ex;
	}	
});
