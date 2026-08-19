/**
 * @return {Array/VCFA:Project}
 */
(function () {
	return Server.findAllForType("VCFA:Project").filter(p => p.name === 'default-project');
});
