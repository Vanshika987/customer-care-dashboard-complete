package com.example.dashboard.audit;

import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Flux;
import org.springframework.data.domain.Sort;

@RestController
@RequestMapping("/audit-logs")
@CrossOrigin(origins = "http://localhost:3000")
public class AuditLogController {

    private final AuditLogRepository repository;

    public AuditLogController(AuditLogRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public Flux<AuditLog> getAuditLogs() {
        return repository.findAll(
                Sort.by(Sort.Direction.DESC, "createdAt")
        );
    }
}
