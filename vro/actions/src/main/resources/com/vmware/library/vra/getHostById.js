/**
 * @param {string} id
 *
 * @return {VRA:Host}
 */
(function (id) {
    var host = VraHostManager.getHostBySid(id);

    if(host != null) {
        System.log("Host object " + host.name + " found.")
        return host
    }
    else {
        throw "Not a valid host."
    }
        
});
