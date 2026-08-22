/**
 * @runtime node:22
 * @param {string} encodedString
 *
 * @return {string}
 */
(function (encodedString) {
    /**
     * Avkodar en Base64-sträng till klartext.
     * Kräver att Action Runtime är satt till Node.js i vRO.
     * @param {string} encodedString - Den Base64-kodade strängen
     * @returns {string} - Den avkodade klartexten (UTF-8)
     */

    // I Node.js-actions i vRO tar handlern ALLTID emot (context, inputs)
    export function handler(context, inputs) {
        // Extrahera vår parameter från inputs-objektet
        const encodedString = inputs.encodedString;

        if (!encodedString) {
            console.warn("Ingen sträng skickades in för avkodning.");
            return "";
        }

        // Vi tvingar den till en String för säkerhets skull, ifall vRO skickar in en Java-sträng
        const safeString = String(encodedString);

        // Använder den inbyggda Buffer-klassen i Node.js för att koda om från base64 till utf-8
        return Buffer.from(safeString, 'base64').toString('utf-8');
    }
});
