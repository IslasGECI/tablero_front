const { nameFromEmail } = require("../js/hola.js");

describe("nameFromEmail", function () {
    test("turns first.last into First Last", function () {
        const obtained = nameFromEmail("first.last@islas.org.mx");
        const expected = "First Last";

        expect(obtained).toStrictEqual(expected);
    });

    test("keeps a single word", function () {
        const obtained = nameFromEmail("evaristo@islas.org.mx");
        const expected = "Evaristo";

        expect(obtained).toStrictEqual(expected);
    });

    test("normalizes case", function () {
        const obtained = nameFromEmail("FIRST.LAST@islas.org.mx");
        const expected = "First Last";

        expect(obtained).toStrictEqual(expected);
    });

    test("ignores empty segments", function () {
        const obtained = nameFromEmail("first..last@islas.org.mx");
        const expected = "First Last";

        expect(obtained).toStrictEqual(expected);
    });

    test("returns an empty string without an email", function () {
        const obtained = nameFromEmail();
        const expected = "";

        expect(obtained).toStrictEqual(expected);
    });
});
