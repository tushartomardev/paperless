package com.example.notemanager.controllers;

import com.example.notemanager.models.User;
import com.example.notemanager.service.UserService;
import jakarta.servlet.http.HttpSession;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

@Controller
public class AuthController {
    private final UserService userService;
    public AuthController(UserService userService) { this.userService = userService; }

    @GetMapping("/login")
    public String loginForm() { return "login"; }

    @PostMapping("/login")
    public String login(@RequestParam String username,
                        @RequestParam String password,
                        HttpSession session,
                        Model model) {
        User user = userService.authenticate(username, password);
        if (user != null) {
            session.setAttribute("user", user);
            return "redirect:/notes/home";
        }
        model.addAttribute("error", "Invalid credentials");
        return "login";
    }

    @GetMapping("/signup")
    public String signupForm() { return "signup"; }

    // @PostMapping("/signup")
    // public String signup(@RequestParam String username,
    //                      @RequestParam String password,
    //                      HttpSession session,
    //                      Model model) {
    //     User user = userService.registerUser(username, password);
    //     session.setAttribute("user", user);
    //     return "redirect:/notes/home";
    // }

    @PostMapping("/signup")
    public String signup(@RequestParam String username,
                     @RequestParam String password,
                     @RequestParam String confirmPassword,
                     RedirectAttributes redirectAttributes,
                     HttpSession session,
                     Model model) {

        if (!password.equals(confirmPassword)) {
            redirectAttributes.addAttribute("error", "Passwords do not match");
            return "redirect:/signup";
        }

        // ✅ Check if username already exists
        if (userService.existsByUsername(username)) {
            redirectAttributes.addAttribute("error", "Username already exists");
            return "redirect:/signup";
        }

        // continue signup logic...
        redirectAttributes.addAttribute("success", true);

        User user = userService.registerUser(username, password);
        session.setAttribute("user", user);
        return "redirect:/login?success";
    }

    @GetMapping("/logout")
    public String logout(HttpSession session) {
        session.invalidate();
        return "redirect:/login";
    }
}