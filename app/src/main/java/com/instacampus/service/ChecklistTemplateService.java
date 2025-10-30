package com.instacampus.service;

import com.instacampus.model.ChecklistTemplate;
import com.instacampus.repository.ChecklistTemplateRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ChecklistTemplateService {

    private final ChecklistTemplateRepository checklistTemplateRepository;

    @Autowired
    public ChecklistTemplateService(ChecklistTemplateRepository checklistTemplateRepository) {
        this.checklistTemplateRepository = checklistTemplateRepository;
    }

    // Create
    public ChecklistTemplate createTemplate(ChecklistTemplate template) {
        return checklistTemplateRepository.save(template);
    }

    // Read
    public List<ChecklistTemplate> getAllTemplates() {
        return checklistTemplateRepository.findAll();
    }

    public ChecklistTemplate getTemplateById(Long id) {
        return checklistTemplateRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("ChecklistTemplate not found"));
    }

    // Update
    public ChecklistTemplate updateTemplate(Long id, ChecklistTemplate updatedTemplate) {
        ChecklistTemplate template = getTemplateById(id);
        template.setName(updatedTemplate.getName());
        template.setItems(updatedTemplate.getItems());
        return checklistTemplateRepository.save(template);
    }

    // Delete
    public void deleteTemplate(Long id) {
        checklistTemplateRepository.deleteById(id);
    }
}
