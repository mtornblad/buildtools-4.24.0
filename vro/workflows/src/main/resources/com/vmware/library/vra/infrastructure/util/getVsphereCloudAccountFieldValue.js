/**
 * @param {VRA:CloudAccountVsphere} account - vSphere cloud account
 * @param {string} field
 *
 * @return {string}
 */
(function (account, field) {
    var result;
    if (!account) {
        return "";
    }

    switch (field) {
        case "id":
            result = account.id;
            break;
        case "name":
            result = account.name;
            break;
        case "description":
            result = account.description;
            break;
        case "hostName":
            result = account.hostName;
            break;
        case "acceptSelfSignedCertificate":
            result = account.acceptSelfSignedCertificate;
            break;
        case "username":
            result = account.username;
            break;
        case "password":
            result = account.password;
            break;
        case "createDefaultZones":
            result = account.createDefaultZones;
            break;
        case "dcid":
            result = account.dcid;
            if (!result)
                result = "onprem";
            break;
        case "associatedCloudAccountIds":
            result = "";
            if (account.linksExtension) {
                var parsedLinks = JSON.parse(account.linksExtension);
                if (parsedLinks) {
                    Object.keys(parsedLinks).forEach(function(linksKey) {
                        if ("associated-cloud-accounts" == linksKey) {
                            var linksValue = parsedLinks[linksKey];
                            if (linksValue) {
                                Object.keys(linksValue).forEach(function(key) {
                                    if ("hrefs" == key) {
                                        result = linksValue[key][0].split("/").pop();
                                    }
                                });
                            }
                        }
                    });
                }
            }
            break;
        case "tags":
            result = account.tags.length;
            break;
        case "password":
            result = account.password;
            break;
    }
    System.log("Field name : " + field + " , Value : " + result);
    return result;
});
