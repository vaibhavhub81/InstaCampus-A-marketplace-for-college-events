package com.instacampus.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.instacampus.model.Package;

@Repository
public interface PackageRepository extends JpaRepository<Package, Long> {
}
