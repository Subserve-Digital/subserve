package co.za.subserve.subserve_backend.controller.adminController;

import java.util.List;
import java.util.UUID;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import co.za.subserve.subserve_backend.model.ServiceOffering;
import co.za.subserve.subserve_backend.service.serviceCatalog.ServiceCatalogService;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/admin/services")
@RequiredArgsConstructor
public class AdminServicesController {
    private final ServiceCatalogService serviceCatalogService;

    @GetMapping
    public List<ServiceOffering> listAll() {
        return serviceCatalogService.getAllServicesForAdmin();
    }

    @PostMapping
    public ServiceOffering create(@RequestBody ServiceOffering body) {
        return serviceCatalogService.createService(body);
    }

    @PutMapping("/{id}")
    public ServiceOffering updateOne(@PathVariable UUID id, @RequestBody ServiceOffering body) {
        return serviceCatalogService.updateService(id, body);
    }

    @PutMapping("/bulk")
    public List<ServiceOffering> updateAll(@RequestBody List<ServiceOffering> body) {
        return serviceCatalogService.updateAllServices(body);
    }

    @PatchMapping("/{id}/visibility")
    public ServiceOffering toggleVisibility(@PathVariable UUID id, @RequestParam boolean visible) {
        return serviceCatalogService.setVisibility(id, visible);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable UUID id) {
        serviceCatalogService.deleteService(id);
    }
}