package co.za.subserve.subserve_backend.repository;

import co.za.subserve.subserve_backend.model.ServiceOffering;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface ServiceOfferingRepository extends JpaRepository<ServiceOffering, UUID> {
    List<ServiceOffering> findAllByVisibleTrueOrderBySortOrderAscTitleAsc();
    List<ServiceOffering> findAllByOrderBySortOrderAscTitleAsc();
}