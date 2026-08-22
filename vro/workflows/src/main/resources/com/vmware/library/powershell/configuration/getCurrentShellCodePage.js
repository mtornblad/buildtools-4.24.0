/**
 * Validates PowerShell Host
 * @param {PowerShell:PowerShellHost} host - host
 *
 * @return {string}
 */
(function (host) {
    if (host.getHostConfig().getConfigurationParameters() && host.getHostConfig().getConfigurationParameters().getShellCodePage()) {
        return host.getHostConfig().getConfigurationParameters().getShellCodePage().name; 
    }

    return "";

});
