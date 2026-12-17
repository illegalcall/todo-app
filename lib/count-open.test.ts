import { describe, expect, it } from "vitest";
import { countOpen } from "./count-open";
import type { Todo } from "@/types/todo";

describe("countOpen", () => {
  it("counts todos that are not completed", () => {
    const todos: Todo[] = [
      { id: "1", title: "a", completed: true },
      { id: "2", title: "b", completed: false },
      { id: "3", title: "c", completed: false },
    ];
    expect(countOpen(todos)).toBe(2);
  });

  it("returns 0 when all are completed", () => {
    const todos: Todo[] = [
      { id: "1", title: "a", completed: true },
      { id: "2", title: "b", completed: true },
    ];
    expect(countOpen(todos)).toBe(0);
  });
});
