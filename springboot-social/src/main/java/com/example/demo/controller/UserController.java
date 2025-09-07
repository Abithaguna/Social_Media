package com.example.demo.controller;
import com.example.demo.entity.User;
import com.example.demo.services.ServiceInt;
import lombok.AllArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@AllArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    @Autowired
    ServiceInt userServices;

    @GetMapping()
    public List<User> getUsers() {
        return userServices.getAllUsers();
    }

    @GetMapping("api/users/{id}")
    public User getUserById(@PathVariable("id") Long userId) {
        return userServices.getUserById(userId);
    }

    @GetMapping("/profile")  
    public User getUserFromToken(@RequestHeader("Authorization") String jwt) {

        User user = userServices.getUserFromToken(jwt);
        user.setPassword(null);
        return user;
    }
}
