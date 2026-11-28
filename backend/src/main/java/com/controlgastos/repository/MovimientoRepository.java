package com.controlgastos.repository;

import com.controlgastos.model.Movimiento;
import com.controlgastos.model.TipoCategoria;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

public interface MovimientoRepository extends JpaRepository<Movimiento, Long> {
    List<Movimiento> findByUsuarioIdOrderByFechaDesc(Long usuarioId);

    @Query("SELECT COALESCE(SUM(m.monto),0) FROM Movimiento m WHERE m.usuario.id=:uid AND m.tipo=:tipo AND m.fecha>=:inicio AND m.fecha<=:fin")
    BigDecimal sumByTipoYMes(@Param("uid") Long uid, @Param("tipo") TipoCategoria tipo,
                             @Param("inicio") LocalDate inicio, @Param("fin") LocalDate fin);

    @Query("SELECT m.categoria.nombre, COALESCE(SUM(m.monto),0) FROM Movimiento m WHERE m.usuario.id=:uid AND m.tipo=:tipo AND m.fecha>=:inicio AND m.fecha<=:fin GROUP BY m.categoria.nombre")
    List<Object[]> sumPorCategoria(@Param("uid") Long uid, @Param("tipo") TipoCategoria tipo,
                               @Param("inicio") LocalDate inicio, @Param("fin") LocalDate fin);

    @Query("SELECT COALESCE(SUM(m.monto),0) FROM Movimiento m WHERE m.usuario.id=:uid AND m.tipo=:tipo AND m.fecha>=:inicio AND m.fecha<=:fin")
    BigDecimal sumUltimosMeses(@Param("uid") Long uid, @Param("tipo") TipoCategoria tipo,
                               @Param("inicio") LocalDate inicio, @Param("fin") LocalDate fin);
}
