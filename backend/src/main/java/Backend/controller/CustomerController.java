 package Backend.controller;

import java.util.Map;

import org.springframework.web.bind.annotation.*;

import Backend.entity.Customer;
import Backend.service.CustomerService;

@RestController
@RequestMapping("/api/customers")
@CrossOrigin(origins = "http://localhost:5173")
public class CustomerController {

    private final CustomerService customerService;

    public CustomerController(CustomerService customerService) {
        this.customerService = customerService;
    }

    @PostMapping("/register")
    public Customer registerCustomer(@RequestBody Customer customer) {
        return customerService.registerCustomer(customer);
    }

    @PostMapping("/login")
    public Map<String, String> loginCustomer(@RequestBody Map<String, String> data) {

        boolean success = customerService.loginCustomer(
            data.get("email"),
            data.get("password")
        );

        if (success) {
            return Map.of("message", "Login Successful");
        }

        throw new RuntimeException("Invalid Password");
    }
}