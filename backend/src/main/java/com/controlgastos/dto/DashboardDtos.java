package com.controlgastos.dto;

import java.math.BigDecimal;
import java.util.List;

public class DashboardDtos {
    public record CategoriaTotal(String categoria, BigDecimal total) {}
    public record MesTotal(String mes, BigDecimal total) {}
    public record ResumenResponse(BigDecimal totalIngresos, BigDecimal totalGastos, BigDecimal balance,
                                  BigDecimal presupuesto, Double porcentajePresupuesto,
                                  List<CategoriaTotal> porCategoria, List<MesTotal> ultimos6Meses) {}
}
