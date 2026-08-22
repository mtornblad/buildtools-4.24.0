/**
 * A fixed name. 
 * @param {string} name - The virtual machine name specified by the client.
 *
 * @return {Any}
 */
(function (name) {
	if (name == null) {
		throw "Unable to create VcCustomizationFixedName. Reason: name cannot be null";
	}
	var fixedName = new VcCustomizationFixedName();
	fixedName.name = name;
	return fixedName;
});
