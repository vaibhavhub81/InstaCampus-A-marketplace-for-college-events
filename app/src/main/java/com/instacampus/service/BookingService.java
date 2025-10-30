package com.instacampus.service;

import com.instacampus.model.Booking;
import com.instacampus.model.Event;
import com.instacampus.model.Vendor;
import com.instacampus.repository.BookingRepository;
import com.instacampus.repository.EventRepository;
import com.instacampus.repository.VendorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final EventRepository eventRepository;
    private final VendorRepository vendorRepository;

    @Autowired
    public BookingService(BookingRepository bookingRepository,
                          EventRepository eventRepository,
                          VendorRepository vendorRepository) {
        this.bookingRepository = bookingRepository;
        this.eventRepository = eventRepository;
        this.vendorRepository = vendorRepository;
    }

    // Create booking with advance payment
    public Booking createBooking(Long eventId, Long vendorId, double advancePayment) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Event not found"));
        Vendor vendor = vendorRepository.findById(vendorId)
                .orElseThrow(() -> new RuntimeException("Vendor not found"));

        Booking booking = new Booking();
        booking.setEvent(event);
        booking.setVendor(vendor);
        booking.setStatus("Pending");
        booking.setAdvancePayment(advancePayment);
        booking.setFullPayment(false);
        return bookingRepository.save(booking);
    }

    // Read
    public List<Booking> getBookingsByEvent(Long eventId) {
        return bookingRepository.findByEventId(eventId);
    }

    public List<Booking> getBookingsByVendor(Long vendorId) {
        return bookingRepository.findByVendorId(vendorId);
    }

    // Update status
    public Booking updateStatus(Long bookingId, String status) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));
        booking.setStatus(status);
        return bookingRepository.save(booking);
    }
}
