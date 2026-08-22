/**
 * Request cancelation of a remote workflow execution task.
 * 
 * Returns as a result the input task token. At the time of return it may or may not have been canceled.
 * 
 * @param {VCO:RemoteWorkflowToken} token - The remote workflow execution task be canceled.
 *
 * @return {void}
 */
(function (token) {
	token.cancel();return token;
});
