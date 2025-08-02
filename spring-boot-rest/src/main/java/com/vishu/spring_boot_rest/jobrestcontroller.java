package com.vishu.spring_boot_rest;


import com.vishu.spring_boot_rest.model.jobpost;
import com.vishu.spring_boot_rest.service.jobservice;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
public class jobrestcontroller {

    @Autowired
    private jobservice service;
    @GetMapping("jobposts")
    @ResponseBody
    public List<jobpost> getalljobs()
    {
        return service.getalljobs();
    }
    @GetMapping("jobpost/{postid}")
    public jobpost getjob(@PathVariable("postid") int postid)
    {
        return service.getjob(postid);
    }
    @PostMapping("jobpost")
        public jobpost addjob(@RequestBody jobpost job)
    {
        service.addjob(job);
        return service.getjob(job.getPostId());

    }
    @PutMapping("jobpost")
    public jobpost updatejob(@RequestBody jobpost job)
    {
        service.updatejob(job);
        return service.getjob(job.getPostId());
    }
    @DeleteMapping("jobpost/{postid}")
    public String deletejob(@PathVariable int postid)
    {
        service.deletejob(postid);
        return "deleted";
    }
    @GetMapping("load")
    public String load()
    {
        service.load();
        return "succeed";
    }
    @GetMapping("jobposts/keyword/{keyword}")
    public List<jobpost>search(@PathVariable("keyword") String keyword)
    {
       return service.search(keyword);

    }

}
