/**
 * Return the VimHost (Virtual Center) for any Vim object
 * @param {Any} object
 *
 * @return {VC:SdkConnection}
 */
(function (object) {
	return object.sdkConnection;
});
