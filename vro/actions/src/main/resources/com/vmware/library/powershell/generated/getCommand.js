/**
 * Auto generated.
 * @param {PowerShell:PowerShellHost} host
 * @param {string} sessionId
 * @param {PowerShell:PowerShellRemotePSObject} psArgumentList
 * @param {Array/string} psVerb
 * @param {Array/string} psNoun
 * @param {Array/string} psPSSnapin
 * @param {number} psTotalCount
 * @param {boolean} psSyntax
 * @param {boolean} psVerbose
 * @param {boolean} psDebug
 * @param {PowerShell:PowerShellRemotePSObject} psErrorAction
 * @param {string} psErrorVariable
 * @param {string} psOutVariable
 * @param {number} psOutBuffer
 *
 * @return {PowerShell:PowerShellRemotePSObject}
 */
(function (host, sessionId, psArgumentList, psVerb, psNoun, psPSSnapin, psTotalCount, psSyntax, psVerbose, psDebug, psErrorAction, psErrorVariable, psOutVariable, psOutBuffer) {
     var oSession = host.getSession(sessionId);
     var cmd = oSession.addCommandFromString('Get-Command');
     if (psArgumentList)
       cmd.addParameter('ArgumentList', psArgumentList)
     if (psVerb)
       cmd.addParameter('Verb', psVerb)
     if (psNoun)
       cmd.addParameter('Noun', psNoun)
     if (psPSSnapin)
       cmd.addParameter('PSSnapin', psPSSnapin)
     if (psTotalCount)
       cmd.addParameter('TotalCount', psTotalCount)
     if (psSyntax && psSyntax==true)
        cmd.addParameter('Syntax', '')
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
    var res; 
    if ( host.inPipeline(sessionId) == false ){ 
      res = System.getModule("com.vmware.library.powershell").invokeCommand(host,sessionId) ;
    }
    return res;
});
