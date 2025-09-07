package com.example.demo.services;

import com.example.demo.config.JwtProvider;
import com.example.demo.entity.User;
import com.example.demo.repository.UserRepo;
import lombok.AllArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@AllArgsConstructor
public class UserServices implements ServiceInt{
    @Autowired
    UserRepo userRepo;

    @Override
    public User createUser(User user){
        Optional<User> userOptional = userRepo.findUserByEmail(user.getEmail());
        if (userOptional.isPresent()){
            throw new IllegalStateException("email is already present");
        }
        return userRepo.save(user);
    }

    @Override
    public List<User> getAllUsers(){
        List<User> users = userRepo.findAll();
        return users;
    }

    @Override
    public User getUserById(Long id){
        Optional<User> userOptional = userRepo.findById(id);
        if (userOptional.isPresent()){
            return userOptional.get();
        }else {
            throw new IllegalStateException("User Id "+id+" does not exist");
        }
    }

    @Override
    public User findUserByEmail(String email) {
        Optional<User> userOptional = userRepo.findUserByEmail(email);
        if (userOptional.isPresent()){
            return userOptional.get();
        }else {
            throw new IllegalStateException("email id not found");
        }
    }

    @Override
    public User getUserFromToken(String jwt) {
        String email = JwtProvider.getEmailFromJwtToken(jwt);
        User user = findUserByEmail(email);
        return user;
    }


}
