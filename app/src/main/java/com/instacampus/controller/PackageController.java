package com.instacampus.controller;

import com.instacampus.model.Package;
import com.instacampus.service.PackageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/packages")
public class PackageController {

    private final PackageService packageService;

    @Autowired
    public PackageController(PackageService packageService) { this.packageService = packageService; }

    @PostMapping
    public Package createPackage(@RequestBody Package pack) {
        return packageService.createPackage(pack);
    }

    @GetMapping
    public List<Package> getAllPackages() {
        return packageService.getAllPackages();
    }

    @GetMapping("/{id}")
    public Package getPackageById(@PathVariable Long id) {
        return packageService.getPackageById(id);
    }

    @PutMapping("/{id}")
    public Package updatePackage(@PathVariable Long id, @RequestBody Package pack) {
        return packageService.updatePackage(id, pack);
    }

    @DeleteMapping("/{id}")
    public void deletePackage(@PathVariable Long id) {
        packageService.deletePackage(id);
    }
}
