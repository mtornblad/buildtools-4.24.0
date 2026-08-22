/**
 * Get RESTOperation header parameter name by a specified parameter index
 * @param {number} index - Index of the paramter to return
 * @param {REST:RESTOperation} operation - Operation which paramter name should return
 *
 * @return {string}
 */
(function (index, operation) {
	return operation != null && operation.getHeaderParameters()[index] ? operation.getHeaderParameters()[index] : "";
});
