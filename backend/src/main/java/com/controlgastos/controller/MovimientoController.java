package com.controlgastos.controller;

import com.controlgastos.dto.MovimientoDtos.*;
import com.controlgastos.service.MovimientoService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/movimientos")
public class MovimientoController {
    private final MovimientoService service;
    public MovimientoController(MovimientoService s){this.service=s;}

    @GetMapping
    public List<MovimientoResponse> listar(Authentication auth,
        @RequestParam(required=false) String mes,
        @RequestParam(required=false) Long categoriaId) {
        return service.listar(auth.getName(), mes, categoriaId);
    }
    @PostMapping
    public ResponseEntity<MovimientoResponse> crear(Authentication auth, @Valid @RequestBody MovimientoRequest req) {
        return ResponseEntity.ok(service.crear(auth.getName(), req));
    }
    @PutMapping("/{id}")
    public MovimientoResponse actualizar(Authentication auth, @PathVariable Long id, @Valid @RequestBody MovimientoRequest req) {
        return service.actualizar(auth.getName(), id, req);
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(Authentication auth, @PathVariable Long id) {
        service.eliminar(auth.getName(), id);
        return ResponseEntity.noContent().build();
    }
}
