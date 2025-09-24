import { Component, ElementRef, QueryList, ViewChildren } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  todos: string[] = [];
  newTodo: string = '';
  editIndex: number | null = null;
  originalValue: string = '';

  @ViewChildren('todoInput') todoInputs!: QueryList<ElementRef>;

  addTodo() {
    if (this.newTodo.trim()) {
      this.todos = [...this.todos, this.newTodo.trim()];
      this.newTodo = '';
    }
  }

  editTodo(index: number) {
    this.editIndex = index;
    this.originalValue = this.todos[index];

    setTimeout(() => {
      const inputToFocus = this.todoInputs.get(index);
      if (inputToFocus) {
        inputToFocus.nativeElement.focus();
        inputToFocus.nativeElement.setSelectionRange(
          inputToFocus.nativeElement.value.length,
          inputToFocus.nativeElement.value.length
        );
      }
    });
  }

  updateTodo(index: number) {
    const trimmedValue = this.todos[index].trim();
    if (trimmedValue) {
      this.todos[index] = trimmedValue; // save trimmed text
    } else {
      this.todos[index] = this.originalValue.trim(); // restore original if empty after trimming
    }
    this.editIndex = null;
  }

  removeTodo(index: number) {
    this.todos.splice(index, 1);
    if (this.editIndex === index) {
      this.editIndex = null;
    }
  }
}