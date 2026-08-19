/**
 * @param {string} path
 * @param {string} element
 * @param {string} attribute
 *
 * @return {Any}
 */
(function (path, element, attribute) {
    var configurationElementCategory = Server.getConfigurationElementCategoryWithPath(path);
    for each (configurationElement in configurationElementCategory.configurationElements){
        if (configurationElement.name == element){
            return configurationElement.getAttributeWithKey(attribute).value;
            break;
        }
    }
});
