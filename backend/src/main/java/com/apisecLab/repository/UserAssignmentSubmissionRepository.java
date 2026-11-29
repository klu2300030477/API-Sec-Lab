package com.apisecLab.repository;
import com.apisecLab.entity.*;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.*;
public interface UserAssignmentSubmissionRepository extends JpaRepository<UserAssignmentSubmission,Long> {
    List<UserAssignmentSubmission> findByUser(User user);
    Optional<UserAssignmentSubmission> findByUserAndAssignment(User user, Assignment assignment);
    long countByUserAndCorrectTrue(User user);
    long countByUser(User user);
}
