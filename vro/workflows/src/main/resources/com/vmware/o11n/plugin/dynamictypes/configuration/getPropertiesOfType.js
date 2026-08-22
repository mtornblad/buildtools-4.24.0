/**
 * @param {DynamicTypes:DynamicTypeDefinition} type
 *
 * @return {Array/string}
 */
(function (type) {
    if (type == null) {
      return null;
    }
    return type.properties;
});
