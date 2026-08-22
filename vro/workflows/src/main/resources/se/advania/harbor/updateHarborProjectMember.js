/**
 * Uppdaterar rollen för en existerande projektmedlem (grupp eller användare).
 * @param {REST:RESTHost} harborHost - REST-hosten för Harbor i vRO.
 * @param {string} projectName - Namnet på Harbor-projektet.
 * @param {number} memberId - Det lokala projektmedlems-ID:t (fås via getHarborProjectMember).
 * @param {number} newRoleId - Den nya rollen (1=Admin, 2=Developer, 3=Guest, 4=Maintainer).
 * @param {string} csrfToken - (Frivillig) CSRF-token från getHarborCsrfToken.
 *
 * @return {boolean}
 */
(function (harborHost, projectName, memberId, newRoleId, csrfToken) {
	if (!harborHost || !projectName || !memberId || !newRoleId) throw "Saknar obligatoriska parametrar.";

	var url = "/api/v2.0/projects/" + encodeURIComponent(projectName) + "/members/" + memberId;
	var payload = { "role_id": newRoleId };

	var request = harborHost.createRequest("PUT", url, JSON.stringify(payload));
	request.contentType = "application/json";
	if (csrfToken) request.setHeader("X-Harbor-CSRF-Token", csrfToken);

	System.log("Uppdaterar projektmedlem ID " + memberId + " till ny roll " + newRoleId);
	var response = request.execute();

	if (response.statusCode === 200) return true;
	throw "Misslyckades att uppdatera projektmedlem [" + response.statusCode + "]: " + response.contentAsString;
});
