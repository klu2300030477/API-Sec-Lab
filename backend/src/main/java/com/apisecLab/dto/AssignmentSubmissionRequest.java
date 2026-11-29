package com.apisecLab.dto;
import jakarta.validation.constraints.NotBlank;
public record AssignmentSubmissionRequest(@NotBlank String selectedOption) {}
