/**
 * @param {MimeAttachment} file
 *
 * @return {boolean}
 */
(function (file) {
    if (file == null) {
      return true;
    }
    return DynamicTypesManager.validateConfigurationPackage(file);
});
