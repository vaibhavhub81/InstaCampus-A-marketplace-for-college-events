package com.instacampus.service;

import com.instacampus.model.User;
import com.instacampus.repository.UserRepository;
import com.instacampus.util.UserDto;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {

    private final UserRepository userRepository;

    @Autowired
    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // =========================
    // Register a new user
    // =========================
    public User registerUser(UserDto userDto) {
        User user = new User();
        user.setName(userDto.getName());
        user.setEmail(userDto.getEmail());
        user.setPassword(userDto.getPassword());
        user.setRole(userDto.getRole());
        return userRepository.save(user);
    }

    // =========================
    // Login user
    // =========================
    public User loginUser(UserDto userDto) {
        User user = userRepository.findByEmail(userDto.getEmail());
        if (user != null && user.getPassword().equals(userDto.getPassword())) {
            return user;
        }
        return null;
    }

    // =========================
    // Get all users
    // =========================
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    // =========================
    // Get user by ID
    // =========================
    public User getUserById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    // =========================
    // Update user by ID
    // =========================
    public User updateUser(Long id, User updatedUser) {
        User user = getUserById(id);
        user.setName(updatedUser.getName());
        user.setEmail(updatedUser.getEmail());
        user.setPassword(updatedUser.getPassword());
        user.setRole(updatedUser.getRole());
        return userRepository.save(user);
    }

    // =========================
    // Delete user by ID
    // =========================
    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }
}
