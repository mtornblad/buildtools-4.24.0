/**
 * Auto generated.
 * @param {PowerShell:PowerShellHost} host
 * @param {string} sessionId
 * @param {PowerShell:PowerShellRemotePSObject} psVM
 * @param {boolean} psKill
 * @param {boolean} psRunAsync
 * @param {PowerShell:PowerShellRemotePSObject} psServer
 * @param {boolean} psVerbose
 * @param {boolean} psDebug
 * @param {PowerShell:PowerShellRemotePSObject} psErrorAction
 * @param {string} psErrorVariable
 * @param {string} psOutVariable
 * @param {number} psOutBuffer
 * @param {boolean} psWhatIf
 * @param {boolean} psConfirm
 *
 * @return {PowerShell:PowerShellRemotePSObject}
 */
(function (host, sessionId, psVM, psKill, psRunAsync, psServer, psVerbose, psDebug, psErrorAction, psErrorVariable, psOutVariable, psOutBuffer, psWhatIf, psConfirm) {
     var oSession = host.getSession(sessionId);
     var cmd = oSession.addCommandFromString('Stop-VM');
     if (psVM)
       cmd.addParameter('VM', psVM)
     if (psKill != null )
     {
        val = ':$false'
        if (psKill == true) {
            val = ':$true'
        }
        cmd.addParameter('Kill'+val,'')
     }
     if (psRunAsync != null )
     {
        val = ':$false'
        if (psRunAsync == true) {
            val = ':$true'
        }
        cmd.addParameter('RunAsync'+val,'')
     }
     if (psServer)
       cmd.addParameter('Server', psServer)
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
     if (psErrorVariable)
       cmd.addParameter('ErrorVariable', psErrorVariable)
     if (psOutVariable)
       cmd.addParameter('OutVariable', psOutVariable)
     if (psOutBuffer)
       cmd.addParameter('OutBuffer', psOutBuffer)
     if (psWhatIf != null )
     {
        val = ':$false'
        if (psWhatIf == true) {
            val = ':$true'
        }
        cmd.addParameter('WhatIf'+val,'')
     }
     if (psConfirm != null )
     {
        val = ':$false'
        if (psConfirm == true) {
            val = ':$true'
        }
        cmd.addParameter('Confirm'+val,'')
     }
    var res; 
    if ( host.inPipeline(sessionId) == false ){ 
      res = System.getModule("com.vmware.library.powershell").invokeCommand(host,sessionId) ;
    }
    return res;
});
