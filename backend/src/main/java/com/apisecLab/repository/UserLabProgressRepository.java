package com.apisecLab.repository;

import com.apisecLab.entity.User;
import com.apisecLab.entity.UserLabProgress;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface UserLabProgressRepository extends JpaRepository<UserLabProgress, Long> {
    long countByUser(User user);
    boolean existsByUserAndLabModuleId(User user, Long labModuleId);
    Optional<UserLabProgress> findByUserAndLabModuleId(User user, Long labModuleId);
    List<UserLabProgress> findTop5ByUserOrderByCompletedAtDesc(User user);
    List<UserLabProgress> findByUserOrderByCompletedAtDesc(User user);
}
