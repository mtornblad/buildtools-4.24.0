/**
 * @param {string} host
 * @param {number} port
 *
 * @return {string}
 */
(function (host, port) {
    var hostStr = undefined;
    var portStr = undefined;

    if (host && host.trim().length >0 ) {
       hostStr  = host.trim();
    }

    if (port && port > 0 ) {
       portStr  = port;
    }

    if (hostStr && portStr) {
      return  "https://" + hostStr +":"+ portStr + "/sms/sdk";
    }
    return null;
});
