/**
 * Delete an existing folder. Return the deletion task.
 * @param {Any} folder - Folder to delete
 *
 * @return {VC:Task}
 */
(function (folder) {
	return folder.destroy_Task();
});
