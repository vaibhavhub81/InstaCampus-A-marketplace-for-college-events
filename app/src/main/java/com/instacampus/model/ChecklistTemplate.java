package com.instacampus.model;

import jakarta.persistence.*;
import java.io.Serializable;
import java.util.List;

@Entity
@Table(name = "checklist_templates")
public class ChecklistTemplate implements Serializable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name; // e.g., Hackathon Checklist
    @ElementCollection
    private List<String> items;

    // ---------------- Constructors ----------------
    public ChecklistTemplate() {}
    public ChecklistTemplate(Long id, String name, List<String> items) {
        this.id = id;
        this.name = name;
        this.items = items;
    }

    // ---------------- Getters & Setters ----------------
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public List<String> getItems() { return items; }
    public void setItems(List<String> items) { this.items = items; }
}
