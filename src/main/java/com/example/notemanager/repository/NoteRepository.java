package com.example.notemanager.repository;

import com.example.notemanager.models.Note;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface NoteRepository extends MongoRepository<Note, String> {
    List<Note> findByUserId(String userId);
    List<Note> findByUserIdAndTitleContainingIgnoreCase(String userId, String title);
}
