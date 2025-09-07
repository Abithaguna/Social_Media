package com.example.demo.services;

import com.example.demo.entity.User;


import java.util.List;

public interface ServiceInt {
    User createUser(User user);
    List<User> getAllUsers();
    User getUserById(Long id);
    User findUserByEmail(String email);
    User getUserFromToken(String jwt);
}
