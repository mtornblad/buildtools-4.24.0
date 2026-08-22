/**
 * Create a folder in an existing folder
 * Return the new folder
 * @param {Any} parentFolder - The new folder's parent folder
 * @param {string} name - Name of the new folder
 *
 * @return {Any}
 */
(function (parentFolder, name) {
	return parentFolder.createFolder(name);
});
