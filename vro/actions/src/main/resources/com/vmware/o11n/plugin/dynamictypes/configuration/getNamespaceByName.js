/**
 * @param {string} name
 *
 * @return {DynamicTypes:DynamicNamespaceDefinition}
 */
(function (name) {
    if (name == null) {
      System.log("getNamespaceByName() --> name is null");
      return null;
    }

    return DynamicTypesManager.getNamespace(name);
});
