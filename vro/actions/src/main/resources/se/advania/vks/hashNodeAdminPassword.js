/**
 * Hash an optional VKS node password using SHA-512 crypt.
 * @id 361be707-691b-43f9-ae0c-85cd9e99245b
 * @runtime node:24
 * @param {SecureString} password
 * @return {SecureString}
 */
(function (password) {
    const { createHash, randomBytes } = require('node:crypto');
    const alphabet = './0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    const rounds = 100000;

    function sha512(...parts) {
        const digest = createHash('sha512');
        for (const part of parts) {
            digest.update(part);
        }
        return digest.digest();
    }

    function repeatToLength(bytes, length) {
        return Buffer.concat(Array(Math.ceil(length / bytes.length)).fill(bytes), length);
    }

    // SHA-crypt uses a byte permutation and little-endian base64 groups.
    function encodeDigest(digest) {
        let encoded = '';
        for (let index = 0; index < 21; index++) {
            let group = (digest[(index * 22) % 63] << 16)
                | (digest[(index * 22 + 21) % 63] << 8)
                | digest[(index * 22 + 42) % 63];
            for (let offset = 0; offset < 4; offset++) {
                encoded += alphabet[group & 63];
                group >>>= 6;
            }
        }
        return encoded + alphabet[digest[63] & 63] + alphabet[digest[63] >>> 6];
    }

    exports.handler = function (context, inputs) {
        if (inputs.password == null || inputs.password === '') {
            return '';
        }
        if (typeof inputs.password !== 'string' || inputs.password.includes('\0')
            || Buffer.byteLength(inputs.password, 'utf8') > 511) {
            throw new Error('Node Admin Password must be at most 511 UTF-8 bytes and contain no NUL characters.');
        }

        const key = Buffer.from(inputs.password, 'utf8');
        const salt = Buffer.from(Array.from(randomBytes(16), byte => alphabet[byte & 63]).join(''), 'ascii');
        const alternate = sha512(key, salt, key);
        const initial = [key, salt, repeatToLength(alternate, key.length)];
        // See Ulrich Drepper's SHA-crypt specification for the mixing rounds.
        for (let length = key.length; length > 0; length >>>= 1) {
            initial.push(length & 1 ? alternate : key);
        }
        let digest = sha512(...initial);
        const repeatedKey = repeatToLength(sha512(...Array(key.length).fill(key)), key.length);
        const repeatedSalt = sha512(...Array(16 + digest[0]).fill(salt)).subarray(0, salt.length);

        for (let round = 0; round < rounds; round++) {
            const parts = [round & 1 ? repeatedKey : digest];
            if (round % 3 !== 0) {
                parts.push(repeatedSalt);
            }
            if (round % 7 !== 0) {
                parts.push(repeatedKey);
            }
            parts.push(round & 1 ? digest : repeatedKey);
            digest = sha512(...parts);
        }

        return `$6$rounds=${rounds}$${salt.toString('ascii')}$${encodeDigest(digest)}`;
    };
});
