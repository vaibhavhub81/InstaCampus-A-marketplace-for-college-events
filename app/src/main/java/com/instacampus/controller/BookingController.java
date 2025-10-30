package com.instacampus.controller;

import com.instacampus.model.Booking;
import com.instacampus.service.BookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    private final BookingService bookingService;

    @Autowired
    public BookingController(BookingService bookingService) { this.bookingService = bookingService; }

    @PostMapping
    public Booking createBooking(@RequestParam Long eventId,
                                 @RequestParam Long vendorId,
                                 @RequestParam double advancePayment) {
        return bookingService.createBooking(eventId, vendorId, advancePayment);
    }

    @GetMapping("/event/{eventId}")
    public List<Booking> getBookingsByEvent(@PathVariable Long eventId) {
        return bookingService.getBookingsByEvent(eventId);
    }

    @GetMapping("/vendor/{vendorId}")
    public List<Booking> getBookingsByVendor(@PathVariable Long vendorId) {
        return bookingService.getBookingsByVendor(vendorId);
    }

    @PutMapping("/{id}/status")
    public Booking updateBookingStatus(@PathVariable Long id, @RequestParam String status) {
        return bookingService.updateStatus(id, status);
    }
}
