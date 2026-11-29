package com.apisecLab.controller;

import com.apisecLab.entity.TheoryModule;
import com.apisecLab.repository.TheoryModuleRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/theory")
public class TheoryController {
    private final TheoryModuleRepository repository;

    public TheoryController(TheoryModuleRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<TheorySummary> findAll() {
        return repository.findAll().stream().map(TheorySummary::from).toList();
    }

    @GetMapping("/{id}")
    public TheoryModule findById(@PathVariable Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Theory module not found"));
    }

    public record TheorySummary(Long id, String code, String title, String description, String category) {
        static TheorySummary from(TheoryModule module) {
            return new TheorySummary(module.getId(), module.getCode(), module.getTitle(),
                    module.getDescription(), module.getCategory());
        }
    }
}
