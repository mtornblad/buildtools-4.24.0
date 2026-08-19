/**
 * Returns the list of Configuration Attribute Description as an Array of Strings
 * @param {ConfigurationElement} confElement
 *
 * @return {Array/string}
 */
(function (confElement) {


	var attributes = confElement.attributes;
	var ret = new Array();
	for(var i=0; i<attributes.length;i++){
		var att = attributes[i];
		if(att.name.indexOf("RdpTemplate")==-1 && att.name.indexOf("ImageCompanyLogo")==-1 && att.name.indexOf("Nav")==-1){
			ret.push(att.description);
		}
	}
	return ret;
});
