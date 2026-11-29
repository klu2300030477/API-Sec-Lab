package com.apisecLab.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record FlagSubmissionRequest(@NotNull Long labModuleId, @NotBlank String flag) {}
