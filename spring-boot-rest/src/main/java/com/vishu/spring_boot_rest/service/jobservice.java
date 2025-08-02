package com.vishu.spring_boot_rest.service;


import com.vishu.spring_boot_rest.model.jobpost;
import com.vishu.spring_boot_rest.repo.jobrepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@Service
public class jobservice {

    @Autowired
    private jobrepo repo;
    public void addjob(jobpost jobpost)
    {
        repo.save(jobpost);

    }
    public List<jobpost> getalljobs()
    {
        return  repo.findAll();

    }

    public jobpost getjob(int postid) {

        return repo.findById(postid).orElse(new jobpost());

    }

    public void updatejob(jobpost job) {
        repo.save(job);
    }

    public void deletejob(int postid) {
        repo.deleteById(postid);
    }

    public void load() {
            List<jobpost> jobs= new ArrayList<>(Arrays.asList(
            new jobpost(1, "Java Developer", "Must have good experience in core Java and advanced Java", 2,
                    List.of("Core Java", "J2EE", "Spring Boot", "Hibernate")),


            new jobpost(2, "Frontend Developer", "Experience in building responsive web applications using React", 3,
                    List.of("HTML", "CSS", "JavaScript", "React")),


            new jobpost(3, "Data Scientist", "Strong background in machine learning and data analysis", 4,
                    List.of("Python", "Machine Learning", "Data Analysis")),


            new jobpost(4, "Network Engineer", "Design and implement computer networks for efficient data communication", 5,
                    List.of("Networking", "Cisco", "Routing", "Switching")),


            new jobpost(5, "Mobile App Developer", "Experience in mobile app development for iOS and Android", 3,
                    List.of("iOS Development", "Android Development", "Mobile App"))
    ));
            repo.saveAll(jobs);


    }

    public List<jobpost>search(String keyword) {
        return repo.findByPostProfileContainingOrPostDescContaining(keyword,keyword);
    }
}
