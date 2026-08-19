/**
 * Activate or deactivate a computer in the Active Directory
 * @param {AD:ComputerAD} computer - The Computer to activate or deactivate
 * @param {boolean} newState - Activate or Deactivate?
 *
 * @return {void}
 */
(function (computer, newState) {
	computer.enabled = newState;
});
