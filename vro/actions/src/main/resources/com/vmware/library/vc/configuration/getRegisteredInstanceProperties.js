/**
 * Returns properties of a registered vCenter Server instance.
 * @param {string} hostUrl
 *
 * @return {Properties}
 */
(function (hostUrl) {
    if (hostUrl === null || hostUrl === undefined) {
        System.log("The 'hostUrl' parameter is null or undefined, returning empty properties.");
        return new Properties();
    }
    return VcPlugin.getRegisteredInstanceProperties(hostUrl);
});
