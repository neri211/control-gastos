package com.controlgastos.service;

import com.controlgastos.dto.MovimientoDtos.*;
import com.controlgastos.model.Movimiento;
import com.controlgastos.repository.*;
import org.springframework.stereotype.Service;
import java.time.YearMonth;
import java.util.List;

@Service
public class MovimientoService {
    private final MovimientoRepository movimientos;
    private final UsuarioRepository usuarios;
    private final CategoriaRepository categorias;

    public MovimientoService(MovimientoRepository m, UsuarioRepository u, CategoriaRepository c) {
        this.movimientos=m; this.usuarios=u; this.categorias=c;
    }

    public List<MovimientoResponse> listar(String email, String mes, Long categoriaId) {
        var u = usuarios.findByEmail(email).orElseThrow();
        var lista = movimientos.findByUsuarioIdOrderByFechaDesc(u.getId());
        return lista.stream()
            .filter(m -> mes == null || YearMonth.from(m.getFecha()).toString().equals(mes))
            .filter(m -> categoriaId == null || (m.getCategoria()!=null && m.getCategoria().getId().equals(categoriaId)))
            .map(this::toResponse).toList();
    }

    public MovimientoResponse crear(String email, MovimientoRequest req) {
        var u = usuarios.findByEmail(email).orElseThrow();
        var cat = req.categoriaId()!=null ? categorias.findById(req.categoriaId()).orElse(null) : null;
        var m = Movimiento.builder().usuario(u).descripcion(req.descripcion()).monto(req.monto())
            .fecha(req.fecha()).tipo(req.tipo()).categoria(cat).build();
        return toResponse(movimientos.save(m));
    }

    public MovimientoResponse actualizar(String email, Long id, MovimientoRequest req) {
        var u = usuarios.findByEmail(email).orElseThrow();
        var m = movimientos.findById(id).filter(x->x.getUsuario().getId().equals(u.getId())).orElseThrow();
        m.setDescripcion(req.descripcion()); m.setMonto(req.monto()); m.setFecha(req.fecha()); m.setTipo(req.tipo());
        if (req.categoriaId()!=null) m.setCategoria(categorias.findById(req.categoriaId()).orElse(null));
        return toResponse(movimientos.save(m));
    }

    public void eliminar(String email, Long id) {
        var u = usuarios.findByEmail(email).orElseThrow();
        var m = movimientos.findById(id).filter(x->x.getUsuario().getId().equals(u.getId())).orElseThrow();
        movimientos.delete(m);
    }

    private MovimientoResponse toResponse(Movimiento m) {
        return new MovimientoResponse(m.getId(), m.getDescripcion(), m.getMonto(), m.getFecha(), m.getTipo(),
            m.getCategoria()!=null?m.getCategoria().getId():null, m.getCategoria()!=null?m.getCategoria().getNombre():null);
    }
}
