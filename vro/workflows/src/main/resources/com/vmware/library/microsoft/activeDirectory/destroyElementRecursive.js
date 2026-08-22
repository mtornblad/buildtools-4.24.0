/**
 * Detroy an element of the Active Directory.
 * @param {Any} element - Any valid element from Active Directoy to destroy
 * @param {boolean} deleteSubtree - Delete element subtree
 *
 * @return {void}
 */
(function (element, deleteSubtree) {
	element.destroy(deleteSubtree);
});
