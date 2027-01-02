package co.za.subserve.subserve_backend.service.serviceCatalog;

import co.za.subserve.subserve_backend.model.ServiceOffering;
import co.za.subserve.subserve_backend.repository.ServiceOfferingRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ServiceCatalogService {

    private final ServiceOfferingRepository repository;

    public List<ServiceOffering> getVisibleServices() {
        return repository.findAllByVisibleTrueOrderBySortOrderAscTitleAsc();
    }

    public List<ServiceOffering> getAllServicesForAdmin() {
        return repository.findAllByOrderBySortOrderAscTitleAsc();
    }

    public ServiceOffering createService(ServiceOffering input) {
        input.setId(null);
        // Explicitly keep hidden unless admin toggles it visible
        input.setVisible(false);
        return repository.save(input);
    }

    public ServiceOffering updateService(UUID id, ServiceOffering input) {
        ServiceOffering existing = repository.findById(id).orElseThrow();
        existing.setCategory(input.getCategory());
        existing.setPillarColor(input.getPillarColor());
        existing.setTitle(input.getTitle());
        existing.setDescription(input.getDescription());
        existing.setPrice(input.getPrice());
        existing.setRoute(input.getRoute());
        existing.setStatus(input.getStatus());
        existing.setVisible(input.isVisible());
        existing.setSortOrder(input.getSortOrder());
        return repository.save(existing);
    }

    @Transactional
    public List<ServiceOffering> updateAllServices(List<ServiceOffering> items) {
        return items.stream()
                .map(item -> item.getId() != null ? updateService(item.getId(), item) : createService(item))
                .toList();
    }

    public ServiceOffering setVisibility(UUID id, boolean visible) {
        ServiceOffering existing = repository.findById(id).orElseThrow();
        existing.setVisible(visible);
        return repository.save(existing);
    }

    public void deleteService(UUID id) {
        repository.deleteById(id);
    }
}