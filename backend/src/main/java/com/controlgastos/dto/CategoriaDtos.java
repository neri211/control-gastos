package com.controlgastos.dto;
import com.controlgastos.model.TipoCategoria;
import jakarta.validation.constraints.NotBlank;
public class CategoriaDtos {
    public record CategoriaRequest(@NotBlank String nombre, String color, TipoCategoria tipo) {}
    public record CategoriaResponse(Long id, String nombre, String color, TipoCategoria tipo) {}
}
