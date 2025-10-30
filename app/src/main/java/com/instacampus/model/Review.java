package com.instacampus.model;

import jakarta.persistence.*;
import java.io.Serializable;

@Entity
@Table(name = "reviews")
public class Review implements Serializable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long bookingId;
    private Long vendorId;
    private int rating; // e.g., 1-5
    private String comment;

    // ---------------- Constructors ----------------
    public Review() {}
    public Review(Long id, Long bookingId, Long vendorId, int rating, String comment) {
        this.id = id;
        this.bookingId = bookingId;
        this.vendorId = vendorId;
        this.rating = rating;
        this.comment = comment;
    }

    // ---------------- Getters & Setters ----------------
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getBookingId() { return bookingId; }
    public void setBookingId(Long bookingId) { this.bookingId = bookingId; }

    public Long getVendorId() { return vendorId; }
    public void setVendorId(Long vendorId) { this.vendorId = vendorId; }

    public int getRating() { return rating; }
    public void setRating(int rating) { this.rating = rating; }

    public String getComment() { return comment; }
    public void setComment(String comment) { this.comment = comment; }
}
