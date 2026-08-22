/**
 * Auto generated.
 * @param {PowerShell:PowerShellHost} host
 * @param {string} sessionId
 * @param {Array/string} psName
 * @param {PowerShell:PowerShellRemotePSObject} psDatastore
 * @param {PowerShell:PowerShellRemotePSObject} psLocation
 * @param {Array/string} psId
 * @param {boolean} psNoRecursion
 * @param {PowerShell:PowerShellRemotePSObject} psServer
 * @param {boolean} psVerbose
 * @param {boolean} psDebug
 * @param {PowerShell:PowerShellRemotePSObject} psErrorAction
 * @param {string} psErrorVariable
 * @param {string} psOutVariable
 * @param {number} psOutBuffer
 *
 * @return {PowerShell:PowerShellRemotePSObject}
 */
(function (host, sessionId, psName, psDatastore, psLocation, psId, psNoRecursion, psServer, psVerbose, psDebug, psErrorAction, psErrorVariable, psOutVariable, psOutBuffer) {
     var oSession = host.getSession(sessionId);
     var cmd = oSession.addCommandFromString('Get-VM');
     if (psName)
       cmd.addParameter('Name', psName)
     if (psDatastore)
       cmd.addParameter('Datastore', psDatastore)
     if (psLocation)
       cmd.addParameter('Location', psLocation)
     if (psId)
       cmd.addParameter('Id', psId)
     if (psNoRecursion && psNoRecursion==true)
        cmd.addParameter('NoRecursion', '')
     if (psServer)
       cmd.addParameter('Server', psServer)
     if (psVerbose && psVerbose==true)
        cmd.addParameter('Verbose', '')
     if (psDebug && psDebug==true)
        cmd.addParameter('Debug', '')
     if (psErrorAction)
       cmd.addParameter('ErrorAction', psErrorAction)
     if (psErrorVariable)
       cmd.addParameter('ErrorVariable', psErrorVariable)
     if (psOutVariable)
       cmd.addParameter('OutVariable', psOutVariable)
     if (psOutBuffer)
       cmd.addParameter('OutBuffer', psOutBuffer)
    var res; if ( host.inPipeline(sessionId) == false ){ 
      res = System.getModule("com.vmware.library.powershell").invokeCommand(host,sessionId) ;
    }
    return res;
});
