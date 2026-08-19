/**
 * Path on VCF Operations Orchestrator server where the key pair for SSH is stored.
 * @return {Path}
 */
(function () {
    // Store in server conf directory
    if (new File("/var/lib/vco").exists) {
        // VCF Operations Orchestrator 7.6
        return "/var/lib/vco/app-server/conf/vco_key";
    } else {
        return "/usr/lib/vco/app-server/conf/vco_key";
    }
});
