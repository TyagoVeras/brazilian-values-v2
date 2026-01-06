import { describe, expect, test } from "vitest";
import {
  parseToArray,
  parseToDate,
  parseToNumber,
} from "../src/brazilian-values";

describe("Parsers", () => {
  test("parseToArray: Parses a brazilian formatted list to an Array", () => {
    const value1 = parseToArray("");
    const value2 = parseToArray("1");
    const value3 = parseToArray("1 e 2");
    const value4 = parseToArray("1, 2, 3, 4 e 5");
    const value5 = parseToArray("Fernanda, Luana e Ana Carolina");

    expect(value1).toEqual([]);
    expect(value2).toEqual(["1"]);
    expect(value3).toEqual(["1", "2"]);
    expect(value4).toEqual(["1", "2", "3", "4", "5"]);
    expect(value5).toEqual(["Fernanda", "Luana", "Ana Carolina"]);
  });

  test("parseToDate: Parses a brazilian formatted date to a Date instance", () => {
    const date = parseToDate("28/03/1996");

    expect(date.getDate()).toBe(28);
    expect(date.getMonth()).toBe(2);
    expect(date.getFullYear()).toBe(1996);
    expect(date.getHours()).toBe(0);
    expect(date.getMinutes()).toBe(0);
    expect(date.getSeconds()).toBe(0);
  });

  test("parseToDate: Throws errors on invalid pattern or date.", () => {
    expect(() => parseToDate("01-01-2001")).toThrow(
      'Value "01-01-2001" does not match format.'
    );
    expect(() => parseToDate("31/02/2001")).toThrow(
      'Value "31/02/2001" is an invalid date.'
    );
  });

  test("parseToDate: Parses a brazilian formatted date and time to a Date instance", () => {
    const date = parseToDate("18/09/2019 22:45:38");

    expect(date.getDate()).toBe(18);
    expect(date.getMonth()).toBe(8);
    expect(date.getFullYear()).toBe(2019);
    expect(date.getHours()).toBe(22);
    expect(date.getMinutes()).toBe(45);
    expect(date.getSeconds()).toBe(38);
  });

  test("parseToDate: Can parse time without seconds", () => {
    const date = parseToDate("21/06/2020 17:01");

    expect(date.getDate()).toBe(21);
    expect(date.getMonth()).toBe(5);
    expect(date.getFullYear()).toBe(2020);
    expect(date.getHours()).toBe(17);
    expect(date.getMinutes()).toBe(1);
  });

  test("parseToNumber: Parses a brazilian formatted number to number", () => {
    expect(parseToNumber("10")).toBe(10);
    expect(parseToNumber("-1.299")).toBe(-1299);
    expect(parseToNumber("0,981")).toBe(0.981);
    expect(parseToNumber("19.898,1298")).toBe(19898.1298);
  });
});
