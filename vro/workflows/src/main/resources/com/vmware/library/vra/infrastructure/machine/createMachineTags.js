/**
 * Attach tags to a machine object.
 * @param {Array/string} newTags - Machine Tag key
 * @param {VRA:Machine} machine - Machine
 *
 * @return {VRA:Machine}
 */
(function (newTags, machine) {
    var inputTags = System.getModule("com.vmware.library.vra.infrastructure.util").convertToTagPropertiesArray(newTags);
    if(inputTags.length>0){
        var tagsArray = new Array();
        //add input tags to array
        for each(var tag in inputTags) {
            addTagObject(tagsArray, tag.key, tag.value);
        }

        //add old tags to array
        var response = VraEntitiesFinder.getMachine(machine.host, machine.id, null);
        if (response && response.tags) {
            var oldTags = response.tags;
            for (var tagIndex in oldTags) {
                addTagObject(tagsArray, oldTags[tagIndex].key, oldTags[tagIndex].value);
            }
        }
        
        //update specification tags property with new array
        var updateMachineSpec = new VraUpdateMachineSpecification();
        updateMachineSpec.tags = tagsArray;

        var machineService = machine.host.createInfrastructureClient().createMachineService();
        return machineService.updateMachine(machine, updateMachineSpec)
    }

    function addTagObject(tagsArray, key, value) {
        var tag = new VraTag();
        tag.key = key;
        tag.value = value;
        tagsArray.push(tag);
        return tagsArray;
    }
});
