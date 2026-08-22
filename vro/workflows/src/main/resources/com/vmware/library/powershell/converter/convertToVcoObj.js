/**
 * Converts the input to a VCO object.
 * i.e if RemotePSObject that represents VM is passed as argument the Action will return Array/Any with size 1 and VC:VirtualMachine at index 0.
 * @param {ResourceElement} converterDefinitionsCSV - Where to look for converter definitions
 * @param {Any} obj - The object to convert
 *
 * @return {Array/Any}
 */
(function (converterDefinitionsCSV, obj) {
    var definitions =  System.getModule("com.vmware.library.powershell.converter").getConverterDefinitions(converterDefinitionsCSV);
    var converter = System.getModule("com.vmware.library.powershell.converter").getConverter(definitions, obj);
    return converter.convert();
});
