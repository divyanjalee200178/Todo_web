package org.example.todo_web_app.dto;

import lombok.*;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class TodoDTO {
    private Long id;
    private String title;
    private String description;
    private boolean completed;
}
