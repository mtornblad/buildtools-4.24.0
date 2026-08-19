/**
 * Get All Tags associated with a Cloud Zone.
 * @param {VRA:Zone} zone - VMware Cloud Foundation Automation Zone
 *
 * @return {Array/VRA:Tag}
 */
(function (zone) {
    if(!zone){
        return new Array();
    }

    return zone.tags;
});
