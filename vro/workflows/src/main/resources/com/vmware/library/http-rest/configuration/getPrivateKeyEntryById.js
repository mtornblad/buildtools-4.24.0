/**
 * @param {string} keyId
 *
 * @return {Configurator:Key}
 */
(function (keyId) {
    var result = Server.findForType("Configurator:Key", keyId);
    if (result != null) {
        System.log("Found key for id: " + keyId);
    } else {
        System.log("Key for id not found: " + keyId);
    }
    return result;
});
