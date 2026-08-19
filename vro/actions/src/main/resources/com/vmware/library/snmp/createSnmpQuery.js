/**
 * @param {SNMP:SnmpDevice} device
 * @param {string} type
 * @param {string} oid
 * @param {string} name
 *
 * @return {SNMP:SnmpQuery}
 */
(function (device, type, oid, name) {
	var query = new SNMPSnmpQuery();
	query.validateAndSetType(type);
	query.validateAndSetOid(oid);
	if (name) {
		query.validateAndSetName(name);
	} else {
		query.validateAndSetName(type + " " + oid);
	}

	return SnmpService.addQuery(device, query);
});
