/**
 * Updates the specified PowerShell Host from the plug-in's repository.
 * @param {PowerShell:PowerShellHost} host - The host to update
 * @param {string} name - The logical name to use for the added PowerShell host
 * @param {string} type - The type of communication - WinRM  is the only supported protocol
 * @param {string} hostName - Host name or IP of the Remote machine
 * @param {string} transportProtocol - The transport protocol. In case of WinRM HTTP and HTTPS options are available
 * @param {string} port - The port on which to communicate. Defaults are 22 for SSH 5985 for WinRM/HTTP and 5986 for WinRM/HTTPS
 * @param {string} username - The username to login to the remote machine
 * @param {SecureString} password - Password to use to login
 * @param {string} sessionMode - Shared session or Session per user modes are supported
 * @param {string} authentication - Specifies authentication mechanism used when communicating with PowerShell host. WinRM protocol supported Basic and Kerberos.
 * @param {string} shellCodePage - Shell code page
 * @param {number} idleTimeout - How long(in milliseconds) session will live if it is idle or disconnected
 * @param {number} readTimeout - How long(in milliseconds) http request read timeout will be. If plugin fails to fetch result within timeout, the workflow will fail
 *
 * @return {PowerShell:PowerShellHost}
 */
(function (host, name, type, hostName, transportProtocol, port, username, password, sessionMode, authentication, shellCodePage, idleTimeout, readTimeout) {
    if( host == null || host == "notfound") {
    	throw "PowerShellHost object is required!";
    }

    var item = host.getHostConfig()
    item.name = name;
    item.type = type;

    var configParams = new PowerShellConfigurationParameters();

    if (shellCodePage !== null && shellCodePage !== undefined && shellCodePage !== "") {
        var shellCodePageEnum = PowerShellShellCodePage.valueOf(shellCodePage);
        configParams.setShellCodePage(shellCodePageEnum);
    }

    if (idleTimeout !== null && idleTimeout !== undefined) {
        configParams.setIdleTimeout(idleTimeout);
    }

    if (readTimeout !== null  && readTimeout !== undefined) {
        configParams.setReadTimeout(readTimeout);
    }

    item.setConfigurationParameters(configParams);

    item.connectionURL = hostName;
    item.transportProtocol = transportProtocol;
    item.authentication = authentication;

    item.port = port
    item.username = username;
    item.password = password;
    item.authorizationMode = PowerShellAuthorizationMode.fromString(sessionMode);
    item = PowerShellHostManager.update(item);

    System.log("PowerShell host '" + name + "' updated successfuly.");

    System.log("result: ");

    System.log(item);
    Server.log(item);

    return item;
});
