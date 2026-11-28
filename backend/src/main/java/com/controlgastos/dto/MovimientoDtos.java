package com.controlgastos.dto;

import com.controlgastos.model.TipoCategoria;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;

public class MovimientoDtos {
    public record MovimientoRequest(
        @NotBlank String descripcion,
        @NotNull @Positive BigDecimal monto,
        @NotNull LocalDate fecha,
        @NotNull TipoCategoria tipo,
        Long categoriaId
    ) {}
    public record MovimientoResponse(Long id, String descripcion, BigDecimal monto, LocalDate fecha,
                                     TipoCategoria tipo, Long categoriaId, String categoriaNombre) {}
}
