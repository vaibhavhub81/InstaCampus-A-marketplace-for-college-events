package com.instacampus.service;

import com.instacampus.model.Referral;
import com.instacampus.repository.ReferralRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ReferralService {

    private final ReferralRepository referralRepository;

    @Autowired
    public ReferralService(ReferralRepository referralRepository) {
        this.referralRepository = referralRepository;
    }

    // Create
    public Referral createReferral(Referral referral) {
        return referralRepository.save(referral);
    }

    // Read
    public List<Referral> getAllReferrals() {
        return referralRepository.findAll();
    }

    public Referral getReferralById(Long id) {
        return referralRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Referral not found"));
    }

    // Update
    public Referral updateReferral(Long id, Referral updatedReferral) {
        Referral referral = getReferralById(id);
        referral.setReferrerId(updatedReferral.getReferrerId());
        referral.setReferredId(updatedReferral.getReferredId());
        referral.setStatus(updatedReferral.getStatus());
        return referralRepository.save(referral);
    }

    // Delete
    public void deleteReferral(Long id) {
        referralRepository.deleteById(id);
    }
}
