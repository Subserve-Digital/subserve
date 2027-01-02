package co.za.subserve.subserve_backend.controller.productController;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import co.za.subserve.subserve_backend.model.ServiceOffering;
import co.za.subserve.subserve_backend.service.serviceCatalog.ServiceCatalogService;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/v1/services")
@RequiredArgsConstructor
public class PublicServicesController {
    private final ServiceCatalogService serviceCatalogService;

    @GetMapping
    public List<ServiceOffering> listVisible() {
        return serviceCatalogService.getVisibleServices();
    }
}
