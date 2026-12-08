 package Backend.controller;

import java.util.Map;
import org.springframework.web.bind.annotation.*;
import Backend.service.AdminService;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:5173")
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    @PostMapping("/login")
    public Map<String, String> loginAdmin(
            @RequestBody Map<String, String> data) {

        boolean success = adminService.loginAdmin(
                data.get("email"),
                data.get("password")
        );

        if (success) {
            return Map.of("message", "Admin Login Successful");
        }

        throw new RuntimeException("Invalid Admin Password");
    }
}