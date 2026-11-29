package com.apisecLab.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "assignments")
public class Assignment {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 180) private String title;
    @Column(nullable = false, length = 700) private String description;
    @Column(nullable = false, length = 80) private String category;
    @Column(nullable = false, length = 20) private String difficulty;
    @Column(nullable = false, columnDefinition = "TEXT") private String question;
    @Column(nullable = false, columnDefinition = "TEXT") private String optionsJson;
    @Column(nullable = false, length = 10) private String correctOption;
    @Column(nullable = false) private int maxScore;
    protected Assignment() {}
    public Assignment(String title, String description, String category, String difficulty,
                      String question, String optionsJson, String correctOption, int maxScore) {
        this.title=title; this.description=description; this.category=category; this.difficulty=difficulty;
        this.question=question; this.optionsJson=optionsJson; this.correctOption=correctOption; this.maxScore=maxScore;
    }
    public Long getId(){return id;} public String getTitle(){return title;} public String getDescription(){return description;}
    public String getCategory(){return category;} public String getDifficulty(){return difficulty;}
    public String getQuestion(){return question;} public String getOptionsJson(){return optionsJson;}
    public String getCorrectOption(){return correctOption;} public int getMaxScore(){return maxScore;}
}
