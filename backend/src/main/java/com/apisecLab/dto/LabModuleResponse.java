package com.apisecLab.dto;
import com.apisecLab.entity.LabModule;
import java.util.List;
public record LabModuleResponse(Long id,String title,String description,String difficulty,String vulnerableEndpoint,String hardenedEndpoint,List<String> hints,boolean completed) {
 public static LabModuleResponse from(LabModule m,List<String> hints,boolean completed){return new LabModuleResponse(m.getId(),m.getTitle(),m.getDescription(),m.getDifficulty(),m.getVulnerableEndpoint(),m.getHardenedEndpoint(),hints,completed);}
}
