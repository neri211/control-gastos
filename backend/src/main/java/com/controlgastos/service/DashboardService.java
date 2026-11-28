package com.controlgastos.service;

import com.controlgastos.dto.DashboardDtos.*;
import com.controlgastos.model.TipoCategoria;
import com.controlgastos.repository.*;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.time.YearMonth;
import java.util.ArrayList;
import java.util.List;

@Service
public class DashboardService {
    private final MovimientoRepository movimientos;
    private final UsuarioRepository usuarios;
    public DashboardService(MovimientoRepository m, UsuarioRepository u){this.movimientos=m;this.usuarios=u;}

    public ResumenResponse resumen(String email, String mesStr) {
        var u = usuarios.findByEmail(email).orElseThrow();
        YearMonth ym = mesStr!=null ? YearMonth.parse(mesStr) : YearMonth.now();
        var inicio = ym.atDay(1); var fin = ym.atEndOfMonth();

        BigDecimal ingresos = nz(movimientos.sumByTipoYMes(u.getId(), TipoCategoria.INGRESO, inicio, fin));
        BigDecimal gastos = nz(movimientos.sumByTipoYMes(u.getId(), TipoCategoria.GASTO, inicio, fin));
        BigDecimal balance = ingresos.subtract(gastos);

        List<CategoriaTotal> porCategoria = movimientos.sumPorCategoria(u.getId(), TipoCategoria.GASTO, inicio, fin).stream()
            .map(r -> new CategoriaTotal((String)r[0], (BigDecimal)r[1])).toList();

        List<MesTotal> ultimos = new ArrayList<>();
        for (int i=5;i>=0;i--) {
            YearMonth m = ym.minusMonths(i);
            BigDecimal total = nz(movimientos.sumUltimosMeses(u.getId(), TipoCategoria.GASTO, m.atDay(1), m.atEndOfMonth()));
            ultimos.add(new MesTotal(m.toString(), total));
        }

        BigDecimal pres = u.getPresupuestoMensual();
        Double porcentaje = (pres!=null && pres.compareTo(BigDecimal.ZERO)>0)
            ? gastos.multiply(BigDecimal.valueOf(100)).divide(pres,2,java.math.RoundingMode.HALF_UP).doubleValue() : null;

        return new ResumenResponse(ingresos, gastos, balance, pres, porcentaje, porCategoria, ultimos);
    }

    private BigDecimal nz(BigDecimal v){ return v==null?BigDecimal.ZERO:v; }
}
