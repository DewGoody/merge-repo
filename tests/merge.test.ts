import { merge } from "../src/merge";

describe("merge()", () => {
  // ── Happy-path ─────────────────────────────────────────────────────────────

  test("merges three non-overlapping arrays into ascending order", () => {
    const c1 = [1, 5, 9];     // ascending
    const c2 = [8, 6, 4];     // descending
    const c3 = [2, 3, 7];     // ascending
    expect(merge(c1, c2, c3)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  test("merges arrays with overlapping values", () => {
    const c1 = [1, 3, 5];
    const c2 = [6, 4, 2];
    const c3 = [2, 3, 7];
    expect(merge(c1, c2, c3)).toEqual([1, 2, 2, 3, 3, 4, 5, 6, 7]);
  });

  test("merges arrays with duplicate values across all three", () => {
    const c1 = [1, 2, 3];
    const c2 = [3, 2, 1];
    const c3 = [1, 2, 3];
    expect(merge(c1, c2, c3)).toEqual([1, 1, 1, 2, 2, 2, 3, 3, 3]);
  });

  test("merges arrays of different lengths", () => {
    const c1 = [1, 10];
    const c2 = [9, 7, 5, 3];
    const c3 = [2, 4, 6, 8, 11];
    expect(merge(c1, c2, c3)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
  });

  // ── Edge cases ─────────────────────────────────────────────────────────────

  test("all three arrays are empty", () => {
    expect(merge([], [], [])).toEqual([]);
  });

  test("only collection_1 has elements", () => {
    expect(merge([1, 2, 3], [], [])).toEqual([1, 2, 3]);
  });

  test("only collection_2 has elements (descending input)", () => {
    expect(merge([], [5, 3, 1], [])).toEqual([1, 3, 5]);
  });

  test("only collection_3 has elements", () => {
    expect(merge([], [], [1, 2, 3])).toEqual([1, 2, 3]);
  });

  test("single-element arrays", () => {
    expect(merge([3], [5], [1])).toEqual([1, 3, 5]);
  });

  test("all arrays contain the same single value", () => {
    expect(merge([7], [7], [7])).toEqual([7, 7, 7]);
  });

  test("all values are zero", () => {
    expect(merge([0, 0], [0, 0], [0, 0])).toEqual([0, 0, 0, 0, 0, 0]);
  });

  test("large arrays merge correctly", () => {
    const c1 = [1, 3, 5, 7, 9, 11];
    const c2 = [12, 10, 8, 6, 4, 2];
    const c3 = [0, 2, 4, 6, 8, 10];
    const result = merge(c1, c2, c3);
    for (let idx = 0; idx < result.length - 1; idx++) {
      expect(result[idx]).toBeLessThanOrEqual(result[idx + 1]);
    }
    expect(result.length).toBe(18);
  });
});
