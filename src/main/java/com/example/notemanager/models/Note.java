package com.example.notemanager.models;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;

@Document(collection = "notes")
public class Note {
    @Id
    private String id;
    private String userId;           // Reference to User
    private String title;
    private String content;
    private String category;
    private String mood;             // happy, neutral, sad
    private String color;            // e.g., #ffb703
    private String priority;         // HIGH, MEDIUM, LOW
    private LocalDateTime reminder;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    
    public String getId() {
        return id;
    }
    public void setId(String id) {
        this.id = id;
    }
    public String getUserId() {
        return userId;
    }
    public void setUserId(String userId) {
        this.userId = userId;
    }
    public String getTitle() {
        return title;
    }
    public void setTitle(String title) {
        this.title = title;
    }
    public String getContent() {
        return content;
    }
    public void setContent(String content) {
        this.content = content;
    }
    public String getCategory() {
        return category;
    }
    public void setCategory(String category) {
        this.category = category;
    }
    public String getMood() {
        return mood;
    }
    public void setMood(String mood) {
        this.mood = mood;
    }
    public String getColor() {
        return color;
    }
    public void setColor(String color) {
        this.color = color;
    }
    public String getPriority() {
        return priority;
    }
    public void setPriority(String priority) {
        this.priority = priority;
    }
    public LocalDateTime getReminder() {
        return reminder;
    }
    public void setReminder(LocalDateTime reminder) {
        this.reminder = reminder;
    }
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
    
    public Note(String id, String userId, String title, String content, String category, String mood, String color,
            String priority, LocalDateTime reminder, LocalDateTime createdAt, LocalDateTime updatedAt) {
        this.id = id;
        this.userId = userId;
        this.title = title;
        this.content = content;
        this.category = category;
        this.mood = mood;
        this.color = color;
        this.priority = priority;
        this.reminder = reminder;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    public Note() {
        
    }

    @Override
    public String toString() {
        return "Note [id=" + id + ", userId=" + userId + ", title=" + title + ", content=" + content + ", category="
                + category + ", mood=" + mood + ", color=" + color + ", priority=" + priority + ", reminder=" + reminder
                + ", createdAt=" + createdAt + ", updatedAt=" + updatedAt + "]";
    }


}