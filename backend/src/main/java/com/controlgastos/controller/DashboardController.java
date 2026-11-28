package com.controlgastos.controller;

import com.controlgastos.dto.DashboardDtos.ResumenResponse;
import com.controlgastos.service.DashboardService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {
    private final DashboardService service;
    public DashboardController(DashboardService s){this.service=s;}

    @GetMapping("/resumen")
    public ResumenResponse resumen(Authentication auth, @RequestParam(required=false) String mes) {
        return service.resumen(auth.getName(), mes);
    }
}
