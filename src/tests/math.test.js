import { describe, it, expect } from 'vitest';
import { add } from '../utils/math';

describe('add function', () => {
  // Individual test case
  it('adds two positive numbers', () => {
    expect(add(2, 3)).toBe(5);
  });
});

// describe() - groups related tests into a suite
// it() or test() - defines a single test case
// expect() - the assertion that checks a value
// toBe() - a matcher that checks strict equality

//// math.test.js
//importing testing functions
//describe()- groups related tests together
//it()- define a single test case
//expect() - is where the actual testing  happens


// import { describe, it, expect } from "vitest"; 
// import { add } from "../components/math";
//  //test suite- a collection of related tests
// describe("add function", () => { 
//     //the actual test case- define one specific scenario
//   it("adds two positive numbers", () => {
//     //the assertion
//     //matcher- checks if the received value === expected value
//     expect(add(2, 3)).toBe(5);
//   });
// });