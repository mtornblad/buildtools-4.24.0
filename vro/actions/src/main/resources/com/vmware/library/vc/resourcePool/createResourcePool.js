/**
 * Create a new Rescource Pool with default CPU and momory allocation (disabled). Returns the new ResourcePool, null if any error.
 * @param {VC:ResourcePool} resourcePool - The parent of the new Resource Pool
 * @param {string} name - Name of the new Resource Pool
 *
 * @return {VC:ResourcePool}
 */
(function (resourcePool, name) {
    // Action 'getSharesInfo' takes a VC:SharesLevel (Finder enum) parameter so we
    //  can't use VcSharesInfo.normal as parameter
    var finderEnum = Server.findForType("VC:SharesLevel", "normal");
    var shares = System.getModule("com.vmware.library.vc.spec").getSharesInfo(finderEnum,0);
    var allocation = System.getModule("com.vmware.library.vc.spec").getResourceAllocationInfo(true,-1,0,shares);

    var resourceConfigSpec = new VcResourceConfigSpec();
    resourceConfigSpec.cpuAllocation = allocation;
    resourceConfigSpec.memoryAllocation = allocation;

    return resourcePool.createResourcePool(name, resourceConfigSpec);
});
