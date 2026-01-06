import { describe, expect, test } from "vitest";
import {
  isCEP,
  isCNPJ,
  isCNPJAlphanumeric,
  isCPF,
  isCPFOrCNPJ,
  isDate,
  isDDD,
  isPhone,
} from "../src/brazilian-values";
import isCAEPF from "../src/validators/isCAEPF";

describe("Validators", () => {
  test("isCEP", () => {
    expect(isCEP("50.833-000")).toBe(true);
    expect(isCEP("02998-050")).toBe(true);
    expect(isCEP("00000000")).toBe(true);
    expect(isCEP("0")).toBe(false);
    expect(isCEP("129.64-000")).toBe(false);
    expect(isCEP("1982891928981982198")).toBe(false);
    expect(isCEP("0299sansjads8-050")).toBe(false);
  });

  test("isCNPJ", () => {
    expect(isCNPJ("41142260000189")).toBe(true);
    expect(isCNPJ("45.723.174/0001-10")).toBe(true);
    expect(isCNPJ("41142260007182")).toBe(false);
    expect(isCNPJ("19.981.127/0001-10")).toBe(false);
    expect(isCNPJ("64.637.agsvs009/0001-90")).toBe(false);
    // Alphanumeric CNPJ tests
    expect(isCNPJ("AB12CD34EF5602")).toBe(true);
    expect(isCNPJ("AB.12C.D34/EF56-02")).toBe(true);
    expect(isCNPJ("AB12CD34EF5600")).toBe(false);
  });

  test("isCNPJAlphanumeric", () => {
    expect(isCNPJAlphanumeric("AB12CD34EF5602")).toBe(true);
    expect(isCNPJAlphanumeric("AB.12C.D34/EF56-02")).toBe(true);
    expect(isCNPJAlphanumeric("AB12CD34EF5600")).toBe(false);
    expect(isCNPJAlphanumeric("AB.12C.D34/EF56-00")).toBe(false);
    expect(isCNPJAlphanumeric("AB.12C.D34/EF56-AA")).toBe(false);
  });

  test("isCAEPF", () => {
    expect(isCAEPF("41142260000101")).toBe(true);
    expect(isCAEPF("457.231.740/001-22")).toBe(true);
    expect(isCAEPF("45.723.174/0001-22")).toBe(false);
    expect(isCAEPF("41142260007182")).toBe(false);
    expect(isCAEPF("19.981.127/0001-10")).toBe(false);
    expect(isCAEPF("64.637.agsvs009/0001-90")).toBe(false);
  });

  test("isCPF", () => {
    expect(isCPF("366.418.768-70")).toBe(true);
    expect(isCPF("36641876870")).toBe(true);
    expect(isCPF("213.198.013-20")).toBe(false);
    expect(isCPF("2131201872781")).toBe(false);
    expect(isCPF("11111111111")).toBe(false);
    expect(isCPF("00000000000")).toBe(false);
    expect(isCPF("111.111.111-11")).toBe(false);
    expect(isCPF("UHASHUISIH910")).toBe(false);
    expect(isCPF("366.41askaosoa8.768-70")).toBe(false);
  });

  test("isCPFOrCNPJ", () => {
    expect(isCPFOrCNPJ("41142260000189")).toBe(true);
    expect(isCPFOrCNPJ("45.723.174/0001-10")).toBe(true);
    expect(isCPFOrCNPJ("41142260007182")).toBe(false);
    expect(isCPFOrCNPJ("19.981.127/0001-10")).toBe(false);
    expect(isCPFOrCNPJ("64.637.agsvs009/0001-90")).toBe(false);
    expect(isCPFOrCNPJ("366.418.768-70")).toBe(true);
    expect(isCPFOrCNPJ("36641876870")).toBe(true);
    expect(isCPFOrCNPJ("213.198.013-20")).toBe(false);
    expect(isCPFOrCNPJ("2131201872781")).toBe(false);
    expect(isCPFOrCNPJ("11111111111")).toBe(false);
    expect(isCPFOrCNPJ("00000000000")).toBe(false);
    expect(isCPFOrCNPJ("111.111.111-11")).toBe(false);
    expect(isCPFOrCNPJ("UHASHUISIH910")).toBe(false);
    expect(isCPFOrCNPJ("366.41askaosoa8.768-70")).toBe(false);
    // Alphanumeric CNPJ tests
    expect(isCPFOrCNPJ("AB12CD34EF5602")).toBe(true);
    expect(isCPFOrCNPJ("AB.12C.D34/EF56-02")).toBe(true);
    expect(isCPFOrCNPJ("AB12CD34EF5600")).toBe(false);
  });

  test("isDate", () => {
    expect(isDate("03/08/2017")).toBe(true);
    expect(isDate("28/13/9017")).toBe(false);
    expect(isDate("00/00/0000")).toBe(false);
    expect(isDate("31/02/2018")).toBe(false);
  });

  test("isDDD", () => {
    expect(isDDD("81")).toBe(true);
    expect(isDDD("10")).toBe(false);
    expect(isDDD("A#")).toBe(false);
  });

  test("isPhone", () => {
    expect(isPhone("+55 (11) 98273-1182")).toBe(true);
    expect(isPhone("11 98273 1182")).toBe(true);
    expect(isPhone("1139723768")).toBe(true);
    expect(isPhone("(23) 3972-3768")).toBe(false);
    expect(isPhone("(13) 6 5093-2093")).toBe(false);
    expect(isPhone("(81) 555 178")).toBe(false);
  });
});
