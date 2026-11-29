package com.apisecLab.controller;

import com.apisecLab.entity.User;
import com.apisecLab.repository.LabModuleRepository;
import com.apisecLab.repository.UserLabProgressRepository;
import com.apisecLab.repository.UserRepository;
import com.apisecLab.repository.AssignmentRepository;
import com.apisecLab.repository.UserAssignmentSubmissionRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.transaction.annotation.Transactional;
import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/profile")
public class ProfileController {
    private final UserRepository users;
    private final LabModuleRepository labs;
    private final UserLabProgressRepository progress;
    private final AssignmentRepository assignments;
    private final UserAssignmentSubmissionRepository assignmentProgress;

    public ProfileController(UserRepository users, LabModuleRepository labs, UserLabProgressRepository progress, AssignmentRepository assignments, UserAssignmentSubmissionRepository assignmentProgress) {
        this.users = users; this.labs = labs; this.progress = progress; this.assignments = assignments; this.assignmentProgress = assignmentProgress;
    }

    @GetMapping
    @Transactional(readOnly = true)
    public ProfileResponse profile(Principal principal) {
        User user = users.findByUsername(principal.getName())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not found"));
        long completedLabs = progress.countByUser(user);
        List<String> completedLabTitles = progress.findByUserOrderByCompletedAtDesc(user).stream()
                .map(item -> item.getLabModule().getTitle().toLowerCase(java.util.Locale.ROOT)).toList();
        long completedAssignments = assignmentProgress.countByUserAndCorrectTrue(user);
        long submittedAssignments = assignmentProgress.countByUser(user);
        int accuracy = submittedAssignments == 0 ? 0 : (int)Math.round(completedAssignments * 100.0 / submittedAssignments);
        List<Achievement> achievements = List.of(
                new Achievement("first-flag", completedLabs > 0),
                new Achievement("on-fire", false),
                new Achievement("sharpshooter", completedLabs >= 5),
                new Achievement("diamond", false));
        return new ProfileResponse(user.getFullName(), user.getUsername(), user.getEmail(), user.getRole(),
                user.getCreatedAt(), completedLabs, (int)completedAssignments, accuracy, achievements, List.of(
                        new Skill("BOLA / IDOR", completedLabTitles.stream().anyMatch(t -> t.contains("bola")) ? 100 : 0),
                        new Skill("Authentication", completedLabTitles.stream().anyMatch(t -> t.contains("jwt")) ? 100 : 0),
                        new Skill("SSRF", completedLabTitles.stream().anyMatch(t -> t.contains("ssrf")) ? 100 : 0),
                        new Skill("Broken Access", completedLabTitles.stream().anyMatch(t -> t.contains("privilege")) ? 100 : 0),
                        new Skill("Security Misconfig", 0)));
    }

    public record ProfileResponse(String fullName, String username, String email, String role,
            java.time.LocalDateTime createdAt, long labsCompleted, int assignmentsCompleted,
            int accuracy, List<Achievement> achievements, List<Skill> skills) {}
    public record Achievement(String id, boolean earned) {}
    public record Skill(String name, int level) {}
}
