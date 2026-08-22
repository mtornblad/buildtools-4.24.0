/**
 * Auto generated.
 * @param {PowerShell:PowerShellHost} host
 * @param {string} sessionId
 * @param {string} psName
 * @param {boolean} psPassThru
 * @param {boolean} psVerbose
 * @param {boolean} psDebug
 * @param {string} psErrorVariable
 * @param {string} psOutVariable
 * @param {number} psOutBuffer
 *
 * @return {void}
 */
(function (host, sessionId, psName, psPassThru, psVerbose, psDebug, psErrorVariable, psOutVariable, psOutBuffer) {
     var oSession = host.getSession(sessionId);
     var cmd = oSession.addCommandFromString('Add-PSSnapin');
     if (psName)
       cmd.addParameter('Name', psName)
     if (psPassThru && psPassThru==true)
        cmd.addParameter('PassThru', '')
     if (psVerbose && psVerbose==true)
        cmd.addParameter('Verbose', '')
     if (psDebug && psDebug==true)
        cmd.addParameter('Debug', '')
     if (psErrorVariable)
       cmd.addParameter('ErrorVariable', psErrorVariable)
     if (psOutVariable)
       cmd.addParameter('OutVariable', psOutVariable)
     if (psOutBuffer)
       cmd.addParameter('OutBuffer', psOutBuffer)

    if ( host.inPipeline(sessionId) == false ){
    	System.getModule("com.vmware.library.powershell").invokeCommand(host,sessionId) ;
    }

});
