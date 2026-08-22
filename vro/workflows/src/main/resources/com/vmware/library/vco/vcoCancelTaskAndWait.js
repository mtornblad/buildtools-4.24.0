/**
 * Request cancelation of a remote workflow execution task and wait till the task terminates.
 * 
 * Returns as a result the input token.
 * 
 * @param {VCO:RemoteWorkflowToken} token - The remote workflow execution task be canceled.
 * @param {number} pollRate - Polling rate for the task state in seconds.
 *
 * @return {void}
 */
(function (token, pollRate) {
	token.cancel();

	var tokenState;
	var tokenFinished;

	while(true) {
		tokenState = token.state;
		tokenFinished = (tokenState == "completed" || tokenState == "failed" || tokenState == "canceled");
		if(tokenFinished) {
			break;
		}
		System.sleep(pollRate * 1000);
	}

	return token;
});
