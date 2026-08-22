/**
 * @runtime node:22
 * @param {string} inputString
 *
 * @return {string}
 */
(function (inputString) {
    /**
     * Kodar en klartextsträng till Base64.
     * Kräver att Action Runtime är satt till Node.js i vRO.
     * @param {string} inputString - Klartexten som ska kodas
     * @returns {string} - Den Base64-kodade strängen
     */

    // I Node.js-actions i vRO tar handlern ALLTID emot (context, inputs)
    export function handler(context, inputs) {
        // Extrahera vår parameter från inputs-objektet
        const inputString = inputs.inputString;

        if (!inputString) {
            console.warn("Ingen sträng skickades in för kodning.");
            return "";
        }

        // Vi tvingar den till en String för säkerhets skull
        const safeString = String(inputString);

        // Använder den inbyggda Buffer-klassen i Node.js för att koda från utf-8 till base64
        return Buffer.from(safeString, 'utf-8').toString('base64');
    }
});
