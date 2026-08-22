/**
 * Validates the memory limit of a particular project cloud zone
 * @param {number} memoryLimit
 *
 * @return {boolean}
 */
(function (memoryLimit) {
    if(memoryLimit>0 && memoryLimit< 4){
            throw "Some of your changes could not be applied: 'memoryLimit' must be 0 (no limit) or at least 4,194,304 bytes. (4MB)."
    }else{
        return true;
    }
});
