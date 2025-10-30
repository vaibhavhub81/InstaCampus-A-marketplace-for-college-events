package com.instacampus.service;

import com.instacampus.model.Review;
import com.instacampus.repository.ReviewRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ReviewService {

    private final ReviewRepository reviewRepository;

    @Autowired
    public ReviewService(ReviewRepository reviewRepository) {
        this.reviewRepository = reviewRepository;
    }

    // Create
    public Review createReview(Review review) {
        return reviewRepository.save(review);
    }

    // Read
    public List<Review> getAllReviews() {
        return reviewRepository.findAll();
    }

    public Review getReviewById(Long id) {
        return reviewRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Review not found"));
    }

    // Update
    public Review updateReview(Long id, Review updatedReview) {
        Review review = getReviewById(id);
        review.setBookingId(updatedReview.getBookingId());
        review.setRating(updatedReview.getRating());
        review.setComment(updatedReview.getComment());
        return reviewRepository.save(review);
    }

    // Delete
    public void deleteReview(Long id) {
        reviewRepository.deleteById(id);
    }
}
