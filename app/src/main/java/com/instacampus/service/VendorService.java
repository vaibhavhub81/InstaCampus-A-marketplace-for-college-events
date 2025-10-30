package com.instacampus.service;

import com.instacampus.model.Vendor;
import com.instacampus.repository.VendorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class VendorService {

    private final VendorRepository vendorRepository;

    @Autowired
    public VendorService(VendorRepository vendorRepository) {
        this.vendorRepository = vendorRepository;
    }

    // Create / Register
    public Vendor registerVendor(Vendor vendor) {
        vendor.setVerified(false);
        return vendorRepository.save(vendor);
    }

    // Read
    public List<Vendor> getAllVendors() {
        return vendorRepository.findAll();
    }

    public Vendor getVendorById(Long id) {
        return vendorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Vendor not found"));
    }

    public List<Vendor> getVendorsByCategory(String category) {
        return vendorRepository.findByServiceCategory(category);
    }

    // Update
    public Vendor updateVendor(Long id, Vendor updatedVendor) {
        Vendor vendor = getVendorById(id);
        vendor.setName(updatedVendor.getName());
        vendor.setServiceCategory(updatedVendor.getServiceCategory());
        vendor.setBasePrice(updatedVendor.getBasePrice());
        vendor.setVerified(updatedVendor.isVerified());
        return vendorRepository.save(vendor);
    }

    // Verify vendor
    public Vendor verifyVendor(Long id) {
        Vendor vendor = getVendorById(id);
        vendor.setVerified(true);
        return vendorRepository.save(vendor);
    }

    // Delete
    public void deleteVendor(Long id) {
        vendorRepository.deleteById(id);
    }
}
