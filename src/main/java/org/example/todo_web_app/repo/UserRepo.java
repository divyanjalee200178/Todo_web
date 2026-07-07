package org.example.todo_web_app.repo;

import org.example.todo_web_app.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface UserRepo extends JpaRepository<User, Integer> {
    //    boolean existsByEmail(String email);
    @Query("SELECT u.uId FROM User u")
    List<Integer> findAllIds();

    @Query("SELECT u.uId FROM User u WHERE u.role IN ('Teacher', 'Admin')")
    List<Integer> findAllIdsByRole();

    @Query("SELECT MAX(u.uId) FROM User u")
    Integer findMaxId();

    User findByEmail(String userName);

    boolean existsByEmail(String userName);

    int deleteByEmail(String userName);

    User findByName(String name);


}
