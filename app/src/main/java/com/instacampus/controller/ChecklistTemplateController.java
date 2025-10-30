package com.instacampus.controller;

import com.instacampus.model.ChecklistTemplate;
import com.instacampus.service.ChecklistTemplateService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/checklist-templates")
public class ChecklistTemplateController {

    private final ChecklistTemplateService checklistTemplateService;

    @Autowired
    public ChecklistTemplateController(ChecklistTemplateService checklistTemplateService) {
        this.checklistTemplateService = checklistTemplateService;
    }

    @PostMapping
    public ChecklistTemplate createTemplate(@RequestBody ChecklistTemplate template) {
        return checklistTemplateService.createTemplate(template);
    }

    @GetMapping
    public List<ChecklistTemplate> getAllTemplates() {
        return checklistTemplateService.getAllTemplates();
    }

    @GetMapping("/{id}")
    public ChecklistTemplate getTemplateById(@PathVariable Long id) {
        return checklistTemplateService.getTemplateById(id);
    }

    @PutMapping("/{id}")
    public ChecklistTemplate updateTemplate(@PathVariable Long id, @RequestBody ChecklistTemplate template) {
        return checklistTemplateService.updateTemplate(id, template);
    }

    @DeleteMapping("/{id}")
    public void deleteTemplate(@PathVariable Long id) {
        checklistTemplateService.deleteTemplate(id);
    }
}
