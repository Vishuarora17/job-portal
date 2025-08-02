package com.vishu.spring_boot_rest.repo;

import com.vishu.spring_boot_rest.model.jobpost;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@Repository
public interface jobrepo extends JpaRepository<jobpost,Integer> {
    List<jobpost> findByPostProfileContainingOrPostDescContaining(String postprofile,String postdesc);
}

//    List<jobpost> jobs= new ArrayList<>(Arrays.asList(
//            new jobpost(1, "Java Developer", "Must have good experience in core Java and advanced Java", 2,
//                    List.of("Core Java", "J2EE", "Spring Boot", "Hibernate")),
//
//
//            new jobpost(2, "Frontend Developer", "Experience in building responsive web applications using React", 3,
//                    List.of("HTML", "CSS", "JavaScript", "React")),
//
//
//            new jobpost(3, "Data Scientist", "Strong background in machine learning and data analysis", 4,
//                    List.of("Python", "Machine Learning", "Data Analysis")),
//
//
//            new jobpost(4, "Network Engineer", "Design and implement computer networks for efficient data communication", 5,
//                    List.of("Networking", "Cisco", "Routing", "Switching")),
//
//
//            new jobpost(5, "Mobile App Developer", "Experience in mobile app development for iOS and Android", 3,
//                    List.of("iOS Development", "Android Development", "Mobile App"))
//    ));
//
//
//    public List<jobpost> getalljobs()
//    {
//        return jobs;
//
//    }
//    public void addjob(jobpost job)
//    {
//        jobs.add(job);
//        System.out.println(jobs);
//    }
//
//    public jobpost getjob(int postid) {
//        for(jobpost post : jobs)
//        {
//            if(post.getPostId() == postid)
//                return post;
//        }
//        return null;
//    }
//
//    public void updatejob(jobpost job) {
//        for(jobpost job1 : jobs)
//            if(job1.getPostId()==job.getPostId())
//            {
//                job1.setPostId(job.getPostId());
//                job1.setPostDesc(job.getPostDesc());
//                job1.setPostProfile(job.getPostProfile());
//                job1.setReqExperience(job.getReqExperience());
//                job1.setPostTechStack(job.getPostTechStack());
//            }
//    }
//
//    public void deletejob(int postid) {
//        for(jobpost job : jobs)
//            if(job.getPostId()==postid)
//                jobs.remove(job);
//    }
