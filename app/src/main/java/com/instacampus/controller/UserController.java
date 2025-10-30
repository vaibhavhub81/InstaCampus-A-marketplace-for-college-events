package com.instacampus.controller;

import com.instacampus.model.User;
import com.instacampus.service.UserService;
import com.instacampus.util.UserDto;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")

public class UserController {

    private final UserService userService;

    @Autowired
    public UserController(UserService userService) {
        this.userService = userService;
    }

    // =========================
    // Register a new user
    // =========================
    @PostMapping("/register")
    public User registerUser(@RequestBody UserDto userDto) {
        return userService.registerUser(userDto);
    }

    // =========================
    // Get all users
    // =========================
    @GetMapping
    public List<User> getAllUsers() {
        return userService.getAllUsers();
    }

    // =========================
    // Get user by ID
    // =========================
    @GetMapping("/{id}")
    public User getUserById(@PathVariable Long id) {
        return userService.getUserById(id);
    }

    // =========================
    // Update user by ID
    // =========================
    @PutMapping("/{id}")
    public User updateUser(@PathVariable Long id, @RequestBody UserDto userDto) {
        // Convert UserDto to User
        User updatedUser = new User();
        updatedUser.setName(userDto.getName());
        updatedUser.setEmail(userDto.getEmail());
        updatedUser.setPassword(userDto.getPassword());
        updatedUser.setRole(userDto.getRole());
        return userService.updateUser(id, updatedUser);
    }

    // =========================
    // Delete user by ID
    // =========================
    @DeleteMapping("/{id}")
    public void deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
    }
}
