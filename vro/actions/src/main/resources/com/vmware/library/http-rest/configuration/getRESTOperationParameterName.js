/**
 * Get the name of an operation input parameter by a specified index.
 * @param {number} index - Index of the paramter to return
 * @param {REST:RESTOperation} operation - Operation which paramter name should return
 *
 * @return {string}
 */
(function (index, operation) {
	return operation != null && operation.inParametersCount > index ? operation.getInParameters()[index] : "";
});
