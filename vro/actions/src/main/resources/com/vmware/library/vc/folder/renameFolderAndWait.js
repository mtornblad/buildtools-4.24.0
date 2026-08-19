/**
 * Rename a given workflow and wait the task's completion
 * @param {Any} folder - The folder to rename
 * @param {string} newName - New name for the folder
 *
 * @return {void}
 */
(function (folder, newName) {
	var task = System.getModule("com.vmware.library.vc.folder").renameFolder(folder,newName);
	System.getModule("com.vmware.library.vc.basic").vim3WaitTaskEnd(task,false,1);
});
