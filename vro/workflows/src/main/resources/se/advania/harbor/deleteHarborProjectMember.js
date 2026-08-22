/**
 * Tar bort (avamregistrerar) en medlem från ett projekt via dess Member ID.
 * @param {REST:RESTHost} harborHost - REST-hosten för Harbor i vRO.
 * @param {string} projectName - Namnet på Harbor-projektet.
 * @param {number} memberId - Det lokala projektmedlems-ID:t (fås via getHarborProjectMember).
 * @param {string} csrfToken - (Frivillig) CSRF-token från getHarborCsrfToken.
 *
 * @return {boolean}
 */
(function (harborHost, projectName, memberId, csrfToken) {
	if (!harborHost || !projectName || !memberId) throw "Saknar obligatoriska parametrar.";

	var url = "/api/v2.0/projects/" + encodeURIComponent(projectName) + "/members/" + memberId;
	var request = harborHost.createRequest("DELETE", url, null);
	if (csrfToken) request.setHeader("X-Harbor-CSRF-Token", csrfToken);

	System.log("Tar bort projektmedlem ID " + memberId + " från projekt '" + projectName + "'");
	var response = request.execute();

	if (response.statusCode === 200 || response.statusCode === 204) return true;
	throw "Misslyckades att radera projektmedlem [" + response.statusCode + "]: " + response.contentAsString;
});
