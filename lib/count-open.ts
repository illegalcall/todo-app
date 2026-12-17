import type { Todo } from "@/types/todo";

export function countOpen(todos: Todo[]): number {
  return todos.filter((todo) => !todo.completed).length;
}
