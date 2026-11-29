package com.apisecLab.controller;

import com.apisecLab.entity.User;
import com.apisecLab.entity.UserLabProgress;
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
import java.time.Duration;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api")
public class DashboardController {
    private final UserRepository users;
    private final LabModuleRepository labs;
    private final UserLabProgressRepository progress;
    private final AssignmentRepository assignments;
    private final UserAssignmentSubmissionRepository assignmentProgress;

    public DashboardController(UserRepository users, LabModuleRepository labs, UserLabProgressRepository progress,
                               AssignmentRepository assignments, UserAssignmentSubmissionRepository assignmentProgress) {
        this.users = users; this.labs = labs; this.progress = progress;
        this.assignments = assignments; this.assignmentProgress = assignmentProgress;
    }

    @GetMapping("/dashboard")
    @Transactional(readOnly = true)
    public DashboardResponse dashboard(Principal principal) {
        User user = currentUser(principal);
        List<UserLabProgress> completed = progress.findByUserOrderByCompletedAtDesc(user);
        List<Activity> activity = completed.stream().limit(5)
                .map(item -> new Activity(item.getLabModule().getTitle(), "COMPLETED", item.getCompletedAt().toString()))
                .toList();
        long submitted = assignmentProgress.countByUser(user);
        long earned = assignmentProgress.countByUserAndCorrectTrue(user);
        int score = assignments.count() == 0 ? 0 : (int)Math.round(earned * 100.0 / assignments.count());
        return new DashboardResponse(user.getUsername(), labs.count(), completed.size(), (int)assignments.count(), (int)submitted,
                score, calculateStreak(completed), activity);
    }

    private int calculateStreak(List<UserLabProgress> completed) {
        if (completed.isEmpty()) return 0;
        java.util.Set<LocalDate> days = completed.stream()
                .map(item -> item.getCompletedAt().toLocalDate()).collect(java.util.stream.Collectors.toSet());
        LocalDate day = LocalDate.now();
        if (!days.contains(day)) day = day.minusDays(1);
        int streak = 0;
        while (days.contains(day)) { streak++; day = day.minusDays(1); }
        return streak;
    }

    private User currentUser(Principal principal) {
        return users.findByUsername(principal.getName())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not found"));
    }

    public record DashboardResponse(String username, long totalModules, long completedModules,
            int totalAssignments, int submittedAssignments, int overallScore, int streak,
            List<Activity> recentActivity) {}
    public record Activity(String moduleName, String status, String date) {}
}
