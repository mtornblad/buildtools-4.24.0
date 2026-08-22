/**
 * @param {string} tier
 * @param {string} nameFilter
 *
 * @return {Array/string}
 * @tag tsCreated
 * @tag se.ts.test
 */
(function (tier, nameFilter) {
    var adHost = AD_HostManager.findHost("5f009656-cf3e-4065-b638-7823aaa9aca7");
    var baseOu = "ou=" + tier + ",OU=TS,DC=sdemo,DC=lan";
    var adObjects = [].concat(
        ActiveDirectory.getEntry("ou=ACCOUNTS, " + baseOu, null, adHost).users,
        // ActiveDirectory.getEntry("ou=GROUPS, " + baseOu, null, adHost).userGroups
    );
    var x = new Test1();
    for (var adObject of adObjects) {
        //x.put(adObject.distinguishedName, adObject.name);
        x.dname = adObject.distinguishedName
        x.put( dname=adObject.distinguishedName, name=adObject.name, username= adObject.username)
    }
    return x;
});
