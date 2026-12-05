import { press } from "./button";
import { expect, test } from "bun:test";

test("[A]", () => {
  expect(press(0, "[3]")).toEqual(3);
  expect(press(3, "[3]")).toEqual(33);
});

test("[*A]", () => {
  expect(press(0, "[*11]")).toEqual(0);
  expect(press(123, "[*11]")).toEqual(1353);
});

test("[/A]", () => {
  expect(press(118, "[/7]")).toEqual(16);
  expect(press(16, "[/7]")).toEqual(2);
});

test("[A->B]", () => {
  expect(press(101, "[1->8]")).toEqual(808);
  expect(press(0, "[0->8]")).toEqual(8);
});

test("[oct]", () => {
  expect(press(123, "[oct]")).toEqual(173);
  expect(press(173, "[oct]")).toEqual(255);
});

test("[bksp]", () => {
  expect(press(26, "[bksp]")).toEqual(2);
  expect(press(2, "[bksp]")).toEqual(0);
});
