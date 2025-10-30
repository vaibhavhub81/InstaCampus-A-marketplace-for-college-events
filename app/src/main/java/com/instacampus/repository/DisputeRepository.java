package com.instacampus.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.instacampus.model.Dispute;
import java.util.List;

@Repository
public interface DisputeRepository extends JpaRepository<Dispute, Long> {
    List<Dispute> findByBookingId(Long bookingId);
    List<Dispute> findByResolvedFalse();
}
