package com.resolveiq.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class SpaController {

    @GetMapping({"/report", "/track", "/track/**", "/admin", "/admin/**"})
    public String forward() {
        return "forward:/index.html";
    }
}
