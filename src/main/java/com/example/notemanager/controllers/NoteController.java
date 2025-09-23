package com.example.notemanager.controllers;

import com.example.notemanager.models.Note;
import com.example.notemanager.models.User;
import com.example.notemanager.repository.NoteRepository;
import jakarta.servlet.http.HttpSession;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@Controller
@RequestMapping("/notes")
public class NoteController {

    private final NoteRepository noteRepository;

    public NoteController(NoteRepository noteRepository) {
        this.noteRepository = noteRepository;
    }

    // ================== HOME ==================
    @GetMapping("/home")
    public String home(HttpSession session, Model model) {
        User user = (User) session.getAttribute("user");
        if (user == null) return "redirect:/login";

        List<Note> notes = noteRepository.findByUserId(user.getId());
        model.addAttribute("notes", notes);
        model.addAttribute("name", user.getUsername());
        return "home";
    }

    // ================== CREATE ==================
    @GetMapping("/new")
    public String newNoteForm(HttpSession session) {
        if (session.getAttribute("user") == null) return "redirect:/login";
        return "new-note";
    }

    @PostMapping("/new")
    public String createNote(@RequestParam String title,
                             @RequestParam String content,
                             @RequestParam(required = false) String category,
                             @RequestParam(required = false) String mood,
                             @RequestParam(required = false) String color,
                             @RequestParam(required = false) String priority,
                             @RequestParam(required = false) 
                             @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime reminder,
                             HttpSession session) {
        User user = (User) session.getAttribute("user");
        if (user == null) return "redirect:/login";

        Note note = new Note();
        note.setUserId(user.getId());
        note.setTitle(title);
        note.setContent(content);
        note.setCategory(category);
        note.setMood(mood);
        note.setColor(color);
        note.setPriority(priority);
        note.setReminder(reminder);
        note.setCreatedAt(LocalDateTime.now());
        note.setUpdatedAt(LocalDateTime.now());

        noteRepository.save(note);
        return "redirect:/notes/home";
    }

    // ================== EDIT / UPDATE ==================
    // @GetMapping("/edit/{id}")
    // public String editNoteForm(@PathVariable String id, HttpSession session, Model model) {
    //     User user = (User) session.getAttribute("user");
    //     if (user == null) return "redirect:/login";

    //     Note note = noteRepository.findById(id).orElse(null);
    //     if (note == null || !note.getUserId().equals(user.getId())) return "redirect:/notes/home";

    //     model.addAttribute("note", note);
    //     return "edit-note";
    // }

    // @PostMapping("/edit/{id}")
    // public String updateNote(@PathVariable String id,
    //                          @RequestParam String title,
    //                          @RequestParam String content,
    //                          @RequestParam(required = false) String category,
    //                          @RequestParam(required = false) String mood,
    //                          @RequestParam(required = false) String color,
    //                          @RequestParam(required = false) String priority,
    //                          @RequestParam(required = false) 
    //                          @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime reminder,
    //                          HttpSession session) {
    //     User user = (User) session.getAttribute("user");
    //     if (user == null) return "redirect:/login";

    //     Note note = noteRepository.findById(id).orElse(null);
    //     if (note == null || !note.getUserId().equals(user.getId())) return "redirect:/notes/home";

    //     note.setTitle(title);
    //     note.setContent(content);
    //     note.setCategory(category);
    //     note.setMood(mood);
    //     note.setColor(color);
    //     note.setPriority(priority);
    //     note.setReminder(reminder);
    //     note.setUpdatedAt(LocalDateTime.now());

    //     noteRepository.save(note);
    //     return "redirect:/notes/home";
    // }

    // ================== DELETE ==================
    @GetMapping("/delete/{id}")
    public String deleteNote(@PathVariable String id, HttpSession session) {
        User user = (User) session.getAttribute("user");
        if (user == null) return "redirect:/login";

        Note note = noteRepository.findById(id).orElse(null);
        if (note != null && note.getUserId().equals(user.getId())) {
            noteRepository.delete(note);
        }
        return "redirect:/notes/home";
    }


    @GetMapping("/search")
    public String searchNotes(@RequestParam(required = false) String query,
                          HttpSession session,
                          Model model) {
    User user = (User) session.getAttribute("user");
    if (user == null) return "redirect:/login";

    List<Note> notes;
    if (query != null && !query.trim().isEmpty()) {
        notes = noteRepository.findByUserIdAndTitleContainingIgnoreCase(user.getId(), query);
    } else {
        notes = noteRepository.findByUserId(user.getId()); // only this user's notes
    }

    model.addAttribute("notes", notes);
    model.addAttribute("searchQuery", query); // so you can keep text in box
    return "home";
}

@GetMapping("/view/{id}")
public String viewNote(@PathVariable String id, 
                        HttpSession session, 
                        Model model) {
    User user = (User) session.getAttribute("user");
    if (user == null) return "redirect:/login";

    Note note = noteRepository.findById(id).orElse(null);
    if (note == null || !note.getUserId().equals(user.getId())) {
        return "redirect:/notes/home"; // redirect if not found or not user's note
    }

    String n = user.getUsername();

    model.addAttribute("note", note);
    model.addAttribute("user", n);
    return "view-note";
}


// ================== EDIT / UPDATE ==================

@GetMapping("/edit/{id}")
public String editNoteForm(@PathVariable String id, HttpSession session, Model model) {
    User user = (User) session.getAttribute("user");
    if (user == null) return "redirect:/login";

    Note note = noteRepository.findById(id).orElse(null);
    if (note == null || !note.getUserId().equals(user.getId())) {
        return "redirect:/notes/home";
    }

    model.addAttribute("note", note);
    return "edit-note";
}

@PostMapping("/edit/{id}")
public String updateNote(@PathVariable String id,
                         @RequestParam String title,
                         @RequestParam String content,
                         @RequestParam String category,
                         @RequestParam String mood,
                         @RequestParam String color,
                         @RequestParam String priority,
                         @RequestParam(required = false) String reminder,
                         HttpSession session) {

    User user = (User) session.getAttribute("user");
    if (user == null) return "redirect:/login";

    Note note = noteRepository.findById(id).orElse(null);
    if (note == null || !note.getUserId().equals(user.getId())) {
        return "redirect:/notes/home";
    }

    note.setTitle(title);
    note.setContent(content);
    note.setCategory(category);
    note.setMood(mood);
    note.setColor(color);
    note.setPriority(priority);
    note.setUpdatedAt(LocalDateTime.now());

    if (reminder != null && !reminder.isBlank()) {
        note.setReminder(LocalDateTime.parse(reminder));
    } else {
        note.setReminder(null);
    }

    noteRepository.save(note);
    return "redirect:/notes/home";
}
}

