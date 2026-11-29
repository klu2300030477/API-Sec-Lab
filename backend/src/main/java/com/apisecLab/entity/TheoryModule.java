package com.apisecLab.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "theory_modules")
public class TheoryModule {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 10)
    private String code;

    @Column(nullable = false, length = 200)
    private String title;

    @Column(nullable = false, length = 500)
    private String description;

    @Column(nullable = false, length = 80)
    private String category;

    @Lob
    @Column(nullable = false, columnDefinition = "LONGTEXT")
    private String content;

    protected TheoryModule() {}

    public TheoryModule(String code, String title, String description, String category, String content) {
        this.code = code;
        this.title = title;
        this.description = description;
        this.category = category;
        this.content = content;
    }

    public Long getId() { return id; }
    public String getCode() { return code; }
    public String getTitle() { return title; }
    public String getDescription() { return description; }
    public String getCategory() { return category; }
    public String getContent() { return content; }
}
