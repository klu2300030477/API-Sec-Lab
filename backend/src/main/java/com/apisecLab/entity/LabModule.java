package com.apisecLab.entity;

import jakarta.persistence.*;
import java.util.List;

@Entity
@Table(name = "lab_modules")
public class LabModule {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 180)
    private String title;

    @Column(nullable = false, length = 700)
    private String description;

    @Column(nullable = false, length = 20)
    private String difficulty;

    @Column(nullable = false, length = 300)
    private String vulnerableEndpoint;

    @Column(nullable = false, length = 300)
    private String hardenedEndpoint;

    @Column(nullable = false, length = 150)
    private String flag;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String hintsJson;

    protected LabModule() {}

    public LabModule(String title, String description, String difficulty, String vulnerableEndpoint,
                     String hardenedEndpoint, String flag, String hintsJson) {
        this.title = title;
        this.description = description;
        this.difficulty = difficulty;
        this.vulnerableEndpoint = vulnerableEndpoint;
        this.hardenedEndpoint = hardenedEndpoint;
        this.flag = flag;
        this.hintsJson = hintsJson;
    }

    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getDescription() { return description; }
    public String getDifficulty() { return difficulty; }
    public String getVulnerableEndpoint() { return vulnerableEndpoint; }
    public String getHardenedEndpoint() { return hardenedEndpoint; }
    public String getFlag() { return flag; }
    public String getHintsJson() { return hintsJson; }
}
