import { describe, expect, test } from "vitest";
import {
  formatToBRL,
  formatToCAEPF,
  formatToCEP,
  formatToCNPJ,
  formatToCNPJAlphanumeric,
  formatToCPF,
  formatToCPFOrCNPJ,
  formatToCapitalized,
  formatToDate,
  formatToDateTime,
  formatToGenericPhone,
  formatToHiddenDigits,
  formatToList,
  formatToNumber,
  formatToPhone,
  formatToRG,
} from "../src/brazilian-values";

describe("Formatters", () => {
  test("formatToBRL", () => {
    expect(formatToBRL(1200.504)).toBe("R$ 1.200,50");
    expect(formatToBRL(0)).toBe("R$ 0,00");
    expect(formatToBRL("-74.89")).toBe("R$ -74,89");
  });

  test("formatToCapitalized", () => {
    expect(formatToCapitalized("cnpj da empresa X")).toBe("CNPJ da Empresa X");
    expect(formatToCapitalized("JOAO ALVES DOS SANTOS FILHO")).toBe(
      "Joao Alves dos Santos Filho"
    );
    expect(formatToCapitalized("SERVIDOR PÚBLICO MUNICIPAL")).toBe(
      "Servidor Público Municipal"
    );
    expect(
      formatToCapitalized("   os PrimEIROS  HOMens da tERra", {
        wordsToKeepLowerCase: ["os", "da"],
      })
    ).toBe("Os Primeiros Homens da Terra");
    expect(
      formatToCapitalized("nova tv foi lançada", {
        wordsToKeepUpperCase: ["tv"],
      })
    ).toBe("Nova TV Foi Lançada");
  });

  test("formatToCapitalized don't trim whitespaces when `trimTrailingWhiteSpaces` is false", () => {
    expect(
      formatToCapitalized("   COM Espaços ANTES E DEPOIS \n\r", {
        wordsToKeepLowerCase: ["e"],
        trimTrailingWhiteSpaces: false,
      })
    ).toBe(" Com Espaços Antes e Depois ");
  });

  test("formatToCapitalized don't transform first word to lower-case", () => {
    expect(
      formatToCapitalized("a primeira palavra é capitalizada", {
        wordsToKeepLowerCase: ["a", "é"],
      })
    ).toBe("A Primeira Palavra é Capitalizada");

    expect(
      formatToCapitalized(
        " a primeira palavra é capitalizada mesmo com espaços ",
        {
          trimTrailingWhiteSpaces: false,
          wordsToKeepLowerCase: ["a", "é", "com"],
        }
      )
    ).toBe(" A Primeira Palavra é Capitalizada Mesmo com Espaços ");
  });

  test("formatToCEP", () => {
    expect(formatToCEP("15998030")).toBe("15998-030");
    expect(formatToCEP("159980")).toBe("15998-0");
  });

  test("formatToCNPJ", () => {
    expect(formatToCNPJ("128781")).toBe("12.878.1");
    expect(formatToCNPJ("32284981000138")).toBe("32.284.981/0001-38");
    expect(formatToCNPJ("00.0.000.00.00--00-00")).toBe("00.000.000/0000-00");
  });

  test("formatToCNPJAlphanumeric", () => {
    expect(formatToCNPJAlphanumeric("AB12CD34EF5602")).toBe(
      "AB.12C.D34/EF56-02"
    );
    expect(formatToCNPJAlphanumeric("AB.12C.D34/EF56-02")).toBe(
      "AB.12C.D34/EF56-02"
    );
    expect(formatToCNPJAlphanumeric("ab12cd34ef5602")).toBe(
      "AB.12C.D34/EF56-02"
    );
    expect(formatToCNPJAlphanumeric("32284981000138")).toBe(
      "32.284.981/0001-38"
    );
    expect(formatToCNPJAlphanumeric("XY987")).toBe("XY.987");
  });

  test("formatToCPF", () => {
    expect(formatToCPF("00000000000")).toBe("000.000.000-00");
    expect(formatToCPF("00000000")).toBe("000.000.00");
    expect(formatToCPF("366.418.768-70")).toBe("366.418.768-70");
  });

  test("formatToCPFOrCNPJ", () => {
    expect(formatToCPFOrCNPJ("00000000000")).toBe("000.000.000-00");
    expect(formatToCPFOrCNPJ("00000000")).toBe("000.000.00");
    expect(formatToCPFOrCNPJ("366.418.768-70")).toBe("366.418.768-70");
    expect(formatToCPFOrCNPJ("32284981000138")).toBe("32.284.981/0001-38");
    expect(formatToCPFOrCNPJ("00.0.000.00.00--00-00")).toBe(
      "00.000.000/0000-00"
    );
    // Alphanumeric CNPJ tests
    expect(formatToCPFOrCNPJ("AB12CD34EF5602")).toBe("AB.12C.D34/EF56-02");
    expect(formatToCPFOrCNPJ("ab12cd34ef5602")).toBe("AB.12C.D34/EF56-02");
  });

  test("formatToDate", () => {
    expect(formatToDate(new Date(2002, 7, 21))).toBe("21/08/2002");
  });

  test("formatToDateTime", () => {
    expect(formatToDateTime(new Date(2002, 7, 21, 18, 30))).toBe(
      "21/08/2002 18:30"
    );
  });

  test("formatToList", () => {
    expect(formatToList(["Vitor", "William", "Fernando"])).toBe(
      "Vitor, William e Fernando"
    );
    expect(formatToList([])).toBe("");
    expect(formatToList(["1", "2"])).toBe("1 e 2");
    expect(formatToList(["Direito Civil"])).toBe("Direito Civil");
  });

  test("formatToNumber", () => {
    expect(formatToNumber(0)).toBe("0");
    expect(formatToNumber(-1299)).toBe("-1.299");
    expect(formatToNumber(0.981)).toBe("0,981");
    expect(formatToNumber("19898.1298")).toBe("19.898,1298");
  });

  test("formatToPhone", () => {
    expect(formatToPhone("11")).toBe("(11");
    expect(formatToPhone("11971626")).toBe("(11) 9716-26");
    expect(formatToPhone("1197162679")).toBe("(11) 9716-2679");
    expect(formatToPhone("11971626799")).toBe("(11) 97162-6799");
  });

  test("formatToRG", () => {
    expect(formatToRG("000000000", "SP")).toBe("00.000.000-0");
    expect(formatToRG("00.00.0000-a", "RJ")).toBe("00.000.000-A");
    expect(formatToRG("00.000.000-B", "SP")).toBe("00.000.000-B");
    expect(formatToRG("00000000x", "RJ")).toBe("00.000.000-X");
    expect(formatToRG("MG-14.808.688", "MG")).toBe("MG-14.808.688");
  });

  test("formatToGenericPhone", () => {
    expect(formatToGenericPhone("23456789")).toBe("2345-6789");
    expect(formatToGenericPhone("923456789")).toBe("92345-6789");
    expect(formatToGenericPhone("21923456789")).toBe("(21) 92345-6789");
    expect(formatToGenericPhone("021923456789")).toBe("021 92345-6789");
    expect(formatToGenericPhone("5521923456789")).toBe("+55 21 92345-6789");
  });

  test("formatToCAEPF", () => {
    expect(formatToCAEPF("1234567")).toBe("123.456.7");
    expect(formatToCAEPF("12345678900199")).toBe("123.456.789/001-99");
    expect(formatToCAEPF("00.000.0.0--0-0000.00")).toBe("000.000.000/000-00");
    expect(formatToCAEPF("123.456.789/001-99")).toBe("123.456.789/001-99");
  });

  test("formatToHiddenDigits", () => {
    expect(formatToHiddenDigits("00.000-000")).toBe("**.*00-000");
    expect(formatToHiddenDigits("03/04/2002", { hider: "-" })).toBe(
      "--/-4/2002"
    );
    expect(formatToHiddenDigits("111.111.111-11", { range: [4, 9] })).toBe(
      "111.***.***-11"
    );
    expect(formatToHiddenDigits("12.345.678-9", { hider: "#", range: 5 })).toBe(
      "##.###.678-9"
    );
    expect(
      formatToHiddenDigits("52.715.348/0001-69", { hider: "@", range: -9 })
    ).toBe("52.715.@@@/@@@@-@@");
  });
});
