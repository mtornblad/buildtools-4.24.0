/**
 * Delete a folder and wait the task's completion
 * @param {Any} folder - Folder to delete
 *
 * @return {void}
 */
(function (folder) {
	var task = System.getModule("com.vmware.library.vc.folder").destroyFolder(folder);
	System.getModule("com.vmware.library.vc.basic").vim3WaitTaskEnd(task,false,1);
});
