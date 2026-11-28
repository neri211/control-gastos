package com.controlgastos.controller;

import com.controlgastos.repository.UsuarioRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.util.Map;

@RestController
@RequestMapping("/api/usuarios")
public class UsuarioController {
    private final UsuarioRepository usuarios;
    public UsuarioController(UsuarioRepository u){this.usuarios=u;}

    @GetMapping("/presupuesto")
    public Map<String, BigDecimal> getPresupuesto(Authentication auth) {
        var u = usuarios.findByEmail(auth.getName()).orElseThrow();
        return Map.of("presupuesto", u.getPresupuestoMensual()!=null?u.getPresupuestoMensual():BigDecimal.ZERO);
    }

    @PutMapping("/presupuesto")
    public Map<String, BigDecimal> setPresupuesto(Authentication auth, @RequestBody Map<String, BigDecimal> body) {
        var u = usuarios.findByEmail(auth.getName()).orElseThrow();
        u.setPresupuestoMensual(body.get("presupuesto"));
        usuarios.save(u);
        return Map.of("presupuesto", u.getPresupuestoMensual());
    }
}
