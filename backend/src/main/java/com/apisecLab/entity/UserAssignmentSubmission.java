package com.apisecLab.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name="user_assignment_submissions", uniqueConstraints=@UniqueConstraint(name="uk_user_assignment", columnNames={"user_id","assignment_id"}))
public class UserAssignmentSubmission {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @ManyToOne(fetch=FetchType.LAZY, optional=false) @JoinColumn(name="user_id", nullable=false) private User user;
    @ManyToOne(fetch=FetchType.LAZY, optional=false) @JoinColumn(name="assignment_id", nullable=false) private Assignment assignment;
    @Column(nullable=false, length=10) private String selectedOption;
    @Column(nullable=false) private boolean correct;
    @Column(nullable=false) private int score;
    @Column(nullable=false) private LocalDateTime submittedAt;
    protected UserAssignmentSubmission() {}
    public UserAssignmentSubmission(User user, Assignment assignment, String selectedOption, boolean correct, int score) {
        this.user=user; this.assignment=assignment; this.selectedOption=selectedOption; this.correct=correct; this.score=score; this.submittedAt=LocalDateTime.now();
    }
    public void revise(String selectedOption, boolean correct, int score) { this.selectedOption=selectedOption; this.correct=correct; this.score=score; this.submittedAt=LocalDateTime.now(); }
    public Assignment getAssignment(){return assignment;} public boolean isCorrect(){return correct;} public int getScore(){return score;} public LocalDateTime getSubmittedAt(){return submittedAt;}
}
