package com.controlgastos.service;

import com.controlgastos.dto.CategoriaDtos.*;
import com.controlgastos.model.Categoria;
import com.controlgastos.repository.*;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CategoriaService {
    private final CategoriaRepository repo;
    private final UsuarioRepository usuarios;
    public CategoriaService(CategoriaRepository r, UsuarioRepository u) { this.repo=r; this.usuarios=u; }

    public List<CategoriaResponse> listar(String email) {
        var u = usuarios.findByEmail(email).orElseThrow();
        return repo.findByUsuarioId(u.getId()).stream().map(this::toResponse).toList();
    }
    public CategoriaResponse crear(String email, CategoriaRequest req) {
        var u = usuarios.findByEmail(email).orElseThrow();
        var c = repo.save(Categoria.builder().usuario(u).nombre(req.nombre()).color(req.color()).tipo(req.tipo()).build());
        return toResponse(c);
    }
    public CategoriaResponse actualizar(String email, Long id, CategoriaRequest req) {
        var u = usuarios.findByEmail(email).orElseThrow();
        var c = repo.findById(id).filter(x -> x.getUsuario().getId().equals(u.getId())).orElseThrow();
        c.setNombre(req.nombre()); c.setColor(req.color()); c.setTipo(req.tipo());
        return toResponse(repo.save(c));
    }
    public void eliminar(String email, Long id) {
        var u = usuarios.findByEmail(email).orElseThrow();
        var c = repo.findById(id).filter(x -> x.getUsuario().getId().equals(u.getId())).orElseThrow();
        repo.delete(c);
    }
    private CategoriaResponse toResponse(Categoria c) {
        return new CategoriaResponse(c.getId(), c.getNombre(), c.getColor(), c.getTipo());
    }
}
