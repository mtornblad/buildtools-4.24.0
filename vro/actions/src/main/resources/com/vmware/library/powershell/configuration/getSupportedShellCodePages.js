/**
 * @return {Array/string}
 */
(function () {
    var result =  [];
    var codePages = PowerShellShellCodePage.values();

    for (var k in codePages) {
       result.push(codePages[k].name);
    }

    return result;
});
