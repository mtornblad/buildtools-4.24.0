/**
 * Auto generated.
 * @param {PowerShell:PowerShellHost} host
 * @param {string} sessionId
 * @param {Array/string} psServer
 * @param {number} psPort
 * @param {string} psProtocol
 * @param {PowerShell:PowerShellRemotePSObject} psCredential
 * @param {string} psUser
 * @param {string} psPassword
 * @param {string} psSession
 * @param {boolean} psNotDefault
 * @param {boolean} psSaveCredentials
 * @param {boolean} psVerbose
 * @param {boolean} psDebug
 * @param {PowerShell:PowerShellRemotePSObject} psErrorAction
 * @param {PowerShell:PowerShellRemotePSObject} psWarningAction
 * @param {string} psErrorVariable
 * @param {string} psWarningVariable
 * @param {string} psOutVariable
 * @param {number} psOutBuffer
 *
 * @return {PowerShell:PowerShellRemotePSObject}
 */
(function (host, sessionId, psServer, psPort, psProtocol, psCredential, psUser, psPassword, psSession, psNotDefault, psSaveCredentials, psVerbose, psDebug, psErrorAction, psWarningAction, psErrorVariable, psWarningVariable, psOutVariable, psOutBuffer) {
     var oSession = host.getSession(sessionId);
     var cmd = oSession.addCommandFromString('Connect-VIServer');
     if (psServer)
       cmd.addParameter('Server', psServer)
     if (psPort)
       cmd.addParameter('Port', psPort)
     if (psProtocol)
       cmd.addParameter('Protocol', "'" + psProtocol+ "'")
     if (psCredential)
       cmd.addParameter('Credential', psCredential)
     if (psUser)
       cmd.addParameter('User', "'" + psUser+ "'")
     if (psPassword)
       cmd.addParameter('Password', "'" + psPassword+ "'")
     if (psSession)
       cmd.addParameter('Session', "'" + psSession+ "'")
     if (psNotDefault != null )
     {
        val = ':$false'
        if (psNotDefault == true) {
            val = ':$true'
        }
        cmd.addParameter('NotDefault'+val,'')
     }
     if (psSaveCredentials != null )
     {
        val = ':$false'
        if (psSaveCredentials == true) {
            val = ':$true'
        }
        cmd.addParameter('SaveCredentials'+val,'')
     }
     if (psVerbose != null )
     {
        val = ':$false'
        if (psVerbose == true) {
            val = ':$true'
        }
        cmd.addParameter('Verbose'+val,'')
     }
     if (psDebug != null )
     {
        val = ':$false'
        if (psDebug == true) {
            val = ':$true'
        }
        cmd.addParameter('Debug'+val,'')
     }
     if (psErrorAction)
       cmd.addParameter('ErrorAction', psErrorAction)
     if (psWarningAction)
       cmd.addParameter('WarningAction', psWarningAction)
     if (psErrorVariable)
       cmd.addParameter('ErrorVariable', "'" + psErrorVariable+ "'")
     if (psWarningVariable)
       cmd.addParameter('WarningVariable', "'" + psWarningVariable+ "'")
     if (psOutVariable)
       cmd.addParameter('OutVariable', "'" + psOutVariable+ "'")
     if (psOutBuffer)
       cmd.addParameter('OutBuffer', psOutBuffer)
    var res; 
    if ( host.inPipeline(sessionId) == false ){ 
      res = System.getModule("com.vmware.library.powershell").invokeCommand(host,sessionId) ;
    }
    return res;
});
