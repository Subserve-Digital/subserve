package co.za.subserve.subserve_backend.controller.adminController;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/admin")
@PreAuthorize("hasRole('SUPER_ADMIN')")
public class AdminController {

    @GetMapping("/health")
    public String health() {
        return "admin ok";
    }

    // Add GET/POST/PUT/DELETE /admin/services backed by JPA + PostgreSQL
}