package org.example.todo_web_app.service;

import org.example.todo_web_app.dto.TodoDTO;

import java.util.List;

public interface TodoService {
    boolean saveTodo(TodoDTO dto);
    List<TodoDTO> getAllTodos();
    TodoDTO getTodoById(Long id);
    boolean updateTodo(TodoDTO dto);

    boolean deleteTodo(Long id);
}
