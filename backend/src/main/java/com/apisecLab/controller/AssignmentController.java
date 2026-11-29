package com.apisecLab.controller;
import com.apisecLab.dto.AssignmentSubmissionRequest;
import com.apisecLab.service.AssignmentService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import java.security.Principal;
import java.util.List;
@RestController
@RequestMapping("/api/assignments")
public class AssignmentController {
    private final AssignmentService service;
    public AssignmentController(AssignmentService service){this.service=service;}
    @GetMapping public List<AssignmentService.AssignmentView> list(Principal principal){return service.list(principal.getName());}
    @GetMapping("/{id}") public AssignmentService.AssignmentDetail detail(@PathVariable Long id, Principal principal){return service.detail(id,principal.getName());}
    @PostMapping("/{id}/submit") public AssignmentService.SubmissionResult submit(@PathVariable Long id,@Valid @RequestBody AssignmentSubmissionRequest request,Principal principal){return service.submit(id,request.selectedOption(),principal.getName());}
}
