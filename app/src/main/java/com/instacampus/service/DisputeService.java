package com.instacampus.service;

import com.instacampus.model.Dispute;
import com.instacampus.repository.DisputeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DisputeService {

    private final DisputeRepository disputeRepository;

    @Autowired
    public DisputeService(DisputeRepository disputeRepository) {
        this.disputeRepository = disputeRepository;
    }

    // Create
    public Dispute createDispute(Dispute dispute) {
        return disputeRepository.save(dispute);
    }

    // Read
    public List<Dispute> getAllDisputes() {
        return disputeRepository.findAll();
    }

    public Dispute getDisputeById(Long id) {
        return disputeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Dispute not found"));
    }

    // Update
    public Dispute updateDispute(Long id, Dispute updatedDispute) {
        Dispute dispute = getDisputeById(id);
        dispute.setBookingId(updatedDispute.getBookingId());
        dispute.setIssue(updatedDispute.getIssue());
        dispute.setStatus(updatedDispute.getStatus());
        return disputeRepository.save(dispute);
    }

    // Delete
    public void deleteDispute(Long id) {
        disputeRepository.deleteById(id);
    }
}
