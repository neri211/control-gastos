package com.controlgastos.service;

import com.controlgastos.dto.AuthDtos.*;
import com.controlgastos.model.*;
import com.controlgastos.repository.*;
import com.controlgastos.security.JwtUtil;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class AuthService {
    private final UsuarioRepository usuarios;
    private final CategoriaRepository categorias;
    private final PasswordEncoder encoder;
    private final AuthenticationManager authManager;
    private final JwtUtil jwtUtil;

    public AuthService(UsuarioRepository usuarios, CategoriaRepository categorias, PasswordEncoder encoder,
                       AuthenticationManager authManager, JwtUtil jwtUtil) {
        this.usuarios = usuarios; this.categorias = categorias; this.encoder = encoder;
        this.authManager = authManager; this.jwtUtil = jwtUtil;
    }

    public AuthResponse register(RegisterRequest req) {
        if (usuarios.existsByEmail(req.email())) throw new RuntimeException("El correo ya está registrado");
        Usuario u = Usuario.builder()
            .nombre(req.nombre()).email(req.email())
            .passwordHash(encoder.encode(req.password())).build();
        usuarios.save(u);
        // Categorías por defecto
        List<Categoria> defaults = List.of(
            cat(u,"Comida","#FF5733",TipoCategoria.GASTO), cat(u,"Transporte","#33A8FF",TipoCategoria.GASTO),
            cat(u,"Vivienda","#FFC300",TipoCategoria.GASTO), cat(u,"Servicios","#9B59B6",TipoCategoria.GASTO),
            cat(u,"Salud","#2ECC71",TipoCategoria.GASTO), cat(u,"Ocio","#E67E22",TipoCategoria.GASTO),
            cat(u,"Compras","#1ABC9C",TipoCategoria.GASTO), cat(u,"Sueldo","#27AE60",TipoCategoria.INGRESO),
            cat(u,"Otro","#95A5A6",TipoCategoria.GASTO)
        );
        categorias.saveAll(defaults);
        return new AuthResponse(jwtUtil.generateToken(u.getEmail()), u.getNombre(), u.getEmail());
    }

    private Categoria cat(Usuario u, String n, String c, TipoCategoria t) {
        return Categoria.builder().usuario(u).nombre(n).color(c).tipo(t).build();
    }

    public AuthResponse login(LoginRequest req) {
        authManager.authenticate(new UsernamePasswordAuthenticationToken(req.email(), req.password()));
        Usuario u = usuarios.findByEmail(req.email()).orElseThrow();
        return new AuthResponse(jwtUtil.generateToken(u.getEmail()), u.getNombre(), u.getEmail());
    }
}
