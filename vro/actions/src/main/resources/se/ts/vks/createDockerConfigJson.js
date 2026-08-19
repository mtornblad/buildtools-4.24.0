/**
 * Create .dockerconfigjson property for Docker Registry Secret
 * @param {string} server - Registry Server
 * @param {string} username
 * @param {SecureString} password
 * @param {string} email - Optional e-mail
 *
 * @return {SecureString}
 * @tag registry
 * @tag docker
 */
(function (server, username, password, email) {
    var plainPassword = password;
    var plainAuth = `${username}:${plainPassword}`;
    var auth = System.getModule("se.ts").base64Encode(plainAuth);

    var serverAuth = {
        username: username,
        password: plainPassword, //räcker kanske med auth 
        email: email,
        auth: auth,
    };
    var auths = {};
    auths[server] = serverAuth;

    var dockerConfig = { auths: auths };
    var json = JSON.stringify(dockerConfig, (key, value) => value ? value : undefined);
    System.debug(JSON.stringify(dockerConfig,null,2));
    return json;
});
