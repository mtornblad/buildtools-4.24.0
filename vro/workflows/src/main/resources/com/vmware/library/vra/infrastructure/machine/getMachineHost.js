/**
 * Get Machine Host object for a given machine.
 * @param {VRA:Machine} machine
 *
 * @return {VRA:Host}
 */
(function (machine) {
    if(!machine){
        return null;
    }
    return machine.host
});
