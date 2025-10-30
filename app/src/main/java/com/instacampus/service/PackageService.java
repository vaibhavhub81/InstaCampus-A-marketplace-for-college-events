package com.instacampus.service;

import com.instacampus.model.Package;
import com.instacampus.repository.PackageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PackageService {

    private final PackageRepository packageRepository;

    @Autowired
    public PackageService(PackageRepository packageRepository) {
        this.packageRepository = packageRepository;
    }

    // Create
    public Package createPackage(Package pack) {
        return packageRepository.save(pack);
    }

    // Read
    public List<Package> getAllPackages() {
        return packageRepository.findAll();
    }

    public Package getPackageById(Long id) {
        return packageRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Package not found"));
    }

    // Update
    public Package updatePackage(Long id, Package updatedPackage) {
        Package pack = getPackageById(id);
        pack.setName(updatedPackage.getName());
        pack.setDescription(updatedPackage.getDescription());
        pack.setPrice(updatedPackage.getPrice());
        return packageRepository.save(pack);
    }

    // Delete
    public void deletePackage(Long id) {
        packageRepository.deleteById(id);
    }
}
