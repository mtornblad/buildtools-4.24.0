/**
 * Adjust a date by adding hours. The adjusted date is returned as result of the action.
 * @param {Date} date - Date to adjust
 * @param {number} hours - Hours to add to the date
 *
 * @return {Date}
 */
(function (date, hours) {
	return new Date(date.getTime() + hours * 60 * 60 * 1000)
});
