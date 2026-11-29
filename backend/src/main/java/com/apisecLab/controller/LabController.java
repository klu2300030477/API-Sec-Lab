package com.apisecLab.controller;

import com.apisecLab.dto.FlagSubmissionRequest;
import com.apisecLab.dto.FlagSubmissionResponse;
import com.apisecLab.dto.LabModuleResponse;
import com.apisecLab.service.LabService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import java.security.Principal;

import java.util.List;

@RestController
@RequestMapping("/api/labs")
public class LabController {
    private final LabService labService;

    public LabController(LabService labService) {
        this.labService = labService;
    }

    @GetMapping
    public List<LabModuleResponse> findAll(Principal principal) {
        return labService.findAll(principal.getName());
    }

    @GetMapping("/{id}")
    public LabModuleResponse findById(@PathVariable Long id, Principal principal) {
        return labService.findById(id, principal.getName());
    }

    @PostMapping("/submit-flag")
    public FlagSubmissionResponse submitFlag(@Valid @RequestBody FlagSubmissionRequest request, Principal principal) {
        return labService.submitFlag(request.labModuleId(), request.flag(), principal.getName());
    }
}
