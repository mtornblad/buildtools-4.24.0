/**
 * @param {number} primaryVlanId
 * @param {number} secondaryVlanId
 *
 * @return {Array/string}
 */
(function (primaryVlanId, secondaryVlanId) {
	return primaryVlanId == secondaryVlanId? ['promiscuous']: ['isolated','community'];
});
