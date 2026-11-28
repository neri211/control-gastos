package com.controlgastos.controller;

import com.controlgastos.dto.CategoriaDtos.*;
import com.controlgastos.service.CategoriaService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/categorias")
public class CategoriaController {
    private final CategoriaService service;
    public CategoriaController(CategoriaService s) { this.service=s; }

    @GetMapping
    public List<CategoriaResponse> listar(Authentication auth) { return service.listar(auth.getName()); }

    @PostMapping
    public ResponseEntity<CategoriaResponse> crear(Authentication auth, @Valid @RequestBody CategoriaRequest req) {
        return ResponseEntity.ok(service.crear(auth.getName(), req));
    }

    @PutMapping("/{id}")
    public CategoriaResponse actualizar(Authentication auth, @PathVariable Long id, @Valid @RequestBody CategoriaRequest req) {
        return service.actualizar(auth.getName(), id, req);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(Authentication auth, @PathVariable Long id) {
        service.eliminar(auth.getName(), id);
        return ResponseEntity.noContent().build();
    }
}
