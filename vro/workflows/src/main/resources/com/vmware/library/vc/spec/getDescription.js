/**
 * Static strings used for describing an object or property. 
 * @param {string} label - Display label.
 * @param {string} summary - Summary description.
 *
 * @return {Any}
 */
(function (label, summary) {
	if (label == null) throw "ReferenceError: Cannot create Description [label cannot be null]";
	if (summary == null) throw "ReferenceError: Cannot create Description [summary cannot be null]";
	var description = new VcDescription();
	description.label = label;
	description.summary = summary;
	return description;
});
