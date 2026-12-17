import { describe, expect, it } from "vitest";
import { countDone } from "./count-done";
import type { Todo } from "@/types/todo";

describe("countDone", () => {
  it("counts completed todos", () => {
    const todos: Todo[] = [
      { id: "1", title: "a", completed: true },
      { id: "2", title: "b", completed: false },
      { id: "3", title: "c", completed: true },
    ];
    expect(countDone(todos)).toBe(2);
  });

  it("returns 0 when none are completed", () => {
    const todos: Todo[] = [
      { id: "1", title: "a", completed: false },
      { id: "2", title: "b", completed: false },
    ];
    expect(countDone(todos)).toBe(0);
  });
});
