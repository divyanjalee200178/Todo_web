package org.example.todo_web_app.service.impl;

import lombok.RequiredArgsConstructor;
import org.example.todo_web_app.dto.TodoDTO;
import org.example.todo_web_app.entity.Todo;
import org.example.todo_web_app.repo.TodoRepository;
import org.example.todo_web_app.service.TodoService;
import org.modelmapper.ModelMapper;
import org.modelmapper.TypeToken;
import org.modelmapper.internal.bytebuddy.description.method.MethodDescription;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class TodoServiceImpl implements TodoService {
    @Autowired
    private TodoRepository todoRepository;

    @Autowired
    private ModelMapper modelMapper;

    @Override
    public boolean saveTodo(TodoDTO dto){
        Todo todo = modelMapper.map(dto, Todo.class);
        todoRepository.save(todo);
        return true;
    }

    @Override
    public boolean updateTodo(TodoDTO dto) {

        Optional<Todo> opt = todoRepository.findById(dto.getId());
        if (!opt.isPresent()) return false;

        Todo todo = opt.get();
        todo.setTitle(dto.getTitle());
        todo.setDescription(dto.getDescription());
        todo.setCompleted(dto.isCompleted());

        todoRepository.save(todo);
        return true;
    }

    @Override
    public boolean deleteTodo(Long id){
        if(todoRepository.existsById(id)){
            todoRepository.deleteById(id);
            return true;
        }
        return false;
    }


    @Override
    public List<TodoDTO> getAllTodos() {
        return modelMapper.map(
                todoRepository.findAll(),
                new TypeToken<List<TodoDTO>>() {}.getType()
        );
    }

    @Override
    public TodoDTO getTodoById(Long id) {
        Optional<Todo> opt = todoRepository.findById(id);
        if (!opt.isPresent()) return null;

        return modelMapper.map(opt.get(), TodoDTO.class);
    }

}
