/**
 * @param {VRA:CloudAccountVsphere} account - vSphere cloud account
 * @param {string} type
 *
 * @return {boolean}
 */
(function (account, type) {
    var result;
    if(!account){
        return false;
    }
    switch(type){
    case "acceptSelfSignedCertificate":
        result = account.acceptSelfSignedCertificate;
        break;
    case "createDefaultZones":
        result = account.createDefaultZones
        break;

    }
    System.debug("Field :"+type+" , Result : "+ result);
    return result;
});
