 package Backend.controller;

import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.*;

import Backend.entity.Booking;
import Backend.service.BookingService;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "http://localhost:5173")
public class BookingController {

    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    @PostMapping("/create")
    public Booking createBooking(@RequestBody Booking booking) {
        return bookingService.createBooking(booking);
    }

    @GetMapping("/{email}")
    public List<Booking> getBookings(@PathVariable String email) {
        return bookingService.getBookingsByEmail(email);
    }

    @GetMapping("/admin/all")
    public List<Booking> getAllBookings() {
        return bookingService.getAllBookings();
    }

    @PutMapping("/admin/status/{id}")
    public Booking updateBookingStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> data) {
        return bookingService.updateBookingStatus(
            id, data.get("status")
        );
    }
}