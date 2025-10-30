package com.instacampus.controller;

import com.instacampus.model.Referral;
import com.instacampus.service.ReferralService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/referrals")
public class ReferralController {

    private final ReferralService referralService;

    @Autowired
    public ReferralController(ReferralService referralService) { this.referralService = referralService; }

    @PostMapping
    public Referral createReferral(@RequestBody Referral referral) {
        return referralService.createReferral(referral);
    }

    @GetMapping
    public List<Referral> getAllReferrals() {
        return referralService.getAllReferrals();
    }

    @GetMapping("/{id}")
    public Referral getReferralById(@PathVariable Long id) {
        return referralService.getReferralById(id);
    }

    @PutMapping("/{id}")
    public Referral updateReferral(@PathVariable Long id, @RequestBody Referral referral) {
        return referralService.updateReferral(id, referral);
    }

    @DeleteMapping("/{id}")
    public void deleteReferral(@PathVariable Long id) {
        referralService.deleteReferral(id);
    }
}
