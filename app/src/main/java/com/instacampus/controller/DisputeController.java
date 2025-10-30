package com.instacampus.controller;

import com.instacampus.model.Dispute;
import com.instacampus.service.DisputeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/disputes")
public class DisputeController {

    private final DisputeService disputeService;

    @Autowired
    public DisputeController(DisputeService disputeService) { this.disputeService = disputeService; }

    @PostMapping
    public Dispute createDispute(@RequestBody Dispute dispute) {
        return disputeService.createDispute(dispute);
    }

    @GetMapping
    public List<Dispute> getAllDisputes() {
        return disputeService.getAllDisputes();
    }

    @GetMapping("/{id}")
    public Dispute getDisputeById(@PathVariable Long id) {
        return disputeService.getDisputeById(id);
    }

    @PutMapping("/{id}")
    public Dispute updateDispute(@PathVariable Long id, @RequestBody Dispute dispute) {
        return disputeService.updateDispute(id, dispute);
    }

    @DeleteMapping("/{id}")
    public void deleteDispute(@PathVariable Long id) {
        disputeService.deleteDispute(id);
    }
}
