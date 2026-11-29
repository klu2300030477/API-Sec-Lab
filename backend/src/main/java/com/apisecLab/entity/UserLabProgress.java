package com.apisecLab.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "user_lab_progress", uniqueConstraints =
        @UniqueConstraint(name = "uk_user_lab_progress", columnNames = {"user_id", "lab_module_id"}))
public class UserLabProgress {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "lab_module_id", nullable = false)
    private LabModule labModule;

    @Column(nullable = false)
    private LocalDateTime completedAt;

    protected UserLabProgress() {}

    public UserLabProgress(User user, LabModule labModule) {
        this.user = user;
        this.labModule = labModule;
        this.completedAt = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public User getUser() { return user; }
    public LabModule getLabModule() { return labModule; }
    public LocalDateTime getCompletedAt() { return completedAt; }
}
