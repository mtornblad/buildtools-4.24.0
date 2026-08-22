/**
 * Rename a given folder. Return the rename task
 * @param {Any} folder - The folder to rename
 * @param {string} newName - New name for the folder
 *
 * @return {VC:Task}
 */
(function (folder, newName) {
	return folder.rename_Task(newName);
});
