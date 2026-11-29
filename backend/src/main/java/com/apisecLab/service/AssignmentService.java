package com.apisecLab.service;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.apisecLab.entity.*;
import com.apisecLab.repository.*;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import java.util.*;
@Service
public class AssignmentService {
 private final AssignmentRepository assignments; private final UserRepository users; private final UserAssignmentSubmissionRepository submissions; private final ObjectMapper mapper;
 public AssignmentService(AssignmentRepository a,UserRepository u,UserAssignmentSubmissionRepository s,ObjectMapper m){assignments=a;users=u;submissions=s;mapper=m;}
 private User user(String username){return users.findByUsername(username).orElseThrow(()->new ResponseStatusException(HttpStatus.UNAUTHORIZED,"User not found"));}
 @Transactional(readOnly=true) public List<AssignmentView> list(String username){User u=user(username);Map<Long,UserAssignmentSubmission> done=new HashMap<>();submissions.findByUser(u).forEach(s->done.put(s.getAssignment().getId(),s));return assignments.findAll().stream().map(a->{UserAssignmentSubmission s=done.get(a.getId());return new AssignmentView(a.getId(),a.getTitle(),a.getDescription(),a.getCategory(),a.getDifficulty(),a.getMaxScore(),s==null?"NOT_STARTED":(s.isCorrect()?"COMPLETED":"IN_PROGRESS"),s==null?0:s.getScore());}).toList();}
 @Transactional(readOnly=true) public AssignmentDetail detail(Long id,String username){User u=user(username);Assignment a=assignment(id);UserAssignmentSubmission s=submissions.findByUserAndAssignment(u,a).orElse(null);return new AssignmentDetail(a.getId(),a.getTitle(),a.getDescription(),a.getCategory(),a.getDifficulty(),a.getQuestion(),options(a),a.getMaxScore(),s!=null,s==null?null:s.getScore());}
 @Transactional public SubmissionResult submit(Long id,String selected,String username){User u=user(username);Assignment a=assignment(id);List<String> opts=options(a);String normalized=selected.trim().toUpperCase(Locale.ROOT);if(normalized.length()!=1||normalized.charAt(0)<'A'||normalized.charAt(0)>='A'+opts.size())throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Choose a valid option");boolean correct=a.getCorrectOption().equalsIgnoreCase(normalized);int score=correct?a.getMaxScore():0;UserAssignmentSubmission s=submissions.findByUserAndAssignment(u,a).orElse(null);if(s!=null&&s.isCorrect())return new SubmissionResult(true,s.getScore(),a.getMaxScore(),"This assignment is already completed on your account.");if(s==null)submissions.save(new UserAssignmentSubmission(u,a,normalized,correct,score));else s.revise(normalized,correct,score);return new SubmissionResult(correct,score,a.getMaxScore(),correct?"Correct answer. Assignment completed.":"Not quite. Review the concept and try again.");}
 private Assignment assignment(Long id){return assignments.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Assignment not found"));}
 private List<String> options(Assignment a){try{return mapper.readValue(a.getOptionsJson(),new TypeReference<List<String>>(){});}catch(Exception e){return List.of();}}
 public record AssignmentView(Long id,String title,String description,String type,String difficulty,int maxScore,String status,int score){}
 public record AssignmentDetail(Long id,String title,String description,String category,String difficulty,String question,List<String> options,int maxScore,boolean submitted,Integer score){}
 public record SubmissionResult(boolean correct,int score,int maxScore,String message){}
}
