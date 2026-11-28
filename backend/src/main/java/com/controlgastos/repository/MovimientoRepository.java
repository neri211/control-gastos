package com.controlgastos.repository;
import com.controlgastos.model.Movimiento;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface MovimientoRepository extends JpaRepository<Movimiento, Long> {
    List<Movimiento> findByUsuarioIdOrderByFechaDesc(Long usuarioId);
}
