/**
 * Auto generated.
 * @param {PowerShell:PowerShellHost} host
 * @param {string} sessionId
 * @param {boolean} psStream
 * @param {number} psWidth
 * @param {PowerShell:PowerShellRemotePSObject} psInputObject
 * @param {boolean} psVerbose
 * @param {boolean} psDebug
 * @param {PowerShell:PowerShellRemotePSObject} psErrorAction
 * @param {string} psErrorVariable
 * @param {string} psOutVariable
 * @param {number} psOutBuffer
 *
 * @return {PowerShell:PowerShellRemotePSObject}
 */
(function (host, sessionId, psStream, psWidth, psInputObject, psVerbose, psDebug, psErrorAction, psErrorVariable, psOutVariable, psOutBuffer) {
     var oSession = host.getSession(sessionId);
     var cmd = oSession.addCommandFromString('Out-String');
     if (psStream != null )
     {
        val = ':$false'
        if (psStream == true) {
            val = ':$true'
        }
        cmd.addParameter('Stream'+val,'')
     }
     if (psWidth)
       cmd.addParameter('Width', psWidth)
     if (psInputObject)
       cmd.addParameter('InputObject', psInputObject)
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
    var res; 
    if ( host.inPipeline(sessionId) == false ){ 
      res = System.getModule("com.vmware.library.powershell").invokeCommand(host,sessionId) ;
    }
    return res;
});
