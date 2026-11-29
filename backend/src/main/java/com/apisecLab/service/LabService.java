package com.apisecLab.service;
import com.apisecLab.dto.*;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.apisecLab.entity.*;
import com.apisecLab.repository.*;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import java.util.*;
@Service
public class LabService {
 private final LabModuleRepository repository; private final UserRepository userRepository; private final UserLabProgressRepository progressRepository; private final ObjectMapper mapper;
 public LabService(LabModuleRepository r,UserRepository u,UserLabProgressRepository p,ObjectMapper mapper){repository=r;userRepository=u;progressRepository=p;this.mapper=mapper;}
 public List<LabModuleResponse> findAll(String username){User u=currentUser(username);return repository.findAll().stream().map(m->toResponse(m,u)).toList();}
 public LabModuleResponse findById(Long id,String username){User u=currentUser(username);return toResponse(repository.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Lab module not found")),u);}
 public FlagSubmissionResponse submitFlag(Long id,String flag,String username){User u=currentUser(username);LabModule m=repository.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Lab module not found"));boolean correct=m.getFlag().equals(flag.trim());if(correct&&!progressRepository.existsByUserAndLabModuleId(u,m.getId()))progressRepository.save(new UserLabProgress(u,m));return new FlagSubmissionResponse(correct,correct?"Flag accepted! Lab completed and saved to your personal tracker.":"Incorrect flag. Review the hints and try again.");}
 private User currentUser(String username){return userRepository.findByUsername(username).orElseThrow(()->new ResponseStatusException(HttpStatus.UNAUTHORIZED,"User not found"));}
 private LabModuleResponse toResponse(LabModule m,User u){List<String> hints;try{hints=mapper.readValue(m.getHintsJson(),new TypeReference<List<String>>(){});}catch(Exception e){hints=List.of();}return LabModuleResponse.from(m,hints,progressRepository.existsByUserAndLabModuleId(u,m.getId()));}
}
