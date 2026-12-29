/* Componentes UI. Se suman al catálogo con categorías "UI · ..." */
(() => {
  const BASE = `
    .ui{width:100%;max-width:320px;margin:auto;font-size:13px;color:#f4f4f5;text-align:left}
    .ui *{box-sizing:border-box}
    .ui .box{background:#18181b;border:1px solid #ffffff1f;border-radius:14px;padding:16px}
    .ui small{color:#a1a1aa}
    .ui button{border:0;border-radius:8px;padding:8px 14px;background:#fff;color:#000;font-weight:600;cursor:pointer;transition:transform .16s cubic-bezier(.22,1,.36,1),box-shadow .16s ease,background-color .16s ease}
    .ui button:hover{transform:translateY(-1px);box-shadow:0 8px 18px #0004}
    .ui button:active{transform:scale(.98)}
    .ui button:focus-visible,.ui a:focus-visible,.ui input:focus-visible,.ui textarea:focus-visible,.ui select:focus-visible,.ui summary:focus-visible{outline:2px solid #a5b4fc;outline-offset:3px}
    .ui input{width:100%;padding:9px;margin:4px 0;border-radius:8px;border:1px solid #ffffff2b;background:#0f0f12;color:#fff;transition:border-color .16s ease,box-shadow .16s ease}
    .ui input:focus-visible,.ui textarea:focus-visible,.ui select:focus-visible{border-color:#a5b4fc;box-shadow:0 0 0 3px #818cf833}
    .ui input[type=checkbox]{appearance:none;display:grid;place-content:center;flex:0 0 auto;width:18px;height:18px;padding:0;margin:0;border:1px solid #71717a;border-radius:5px;background:#0f0f12;cursor:pointer;transition:background-color .16s ease,border-color .16s ease,transform .16s cubic-bezier(.34,1.56,.64,1),box-shadow .16s ease}
    .ui input[type=checkbox]::before{content:"";width:8px;height:4px;border:solid #fff;border-width:0 0 2px 2px;transform:rotate(-45deg) scale(0);transition:transform .14s ease}
    .ui input[type=checkbox]:checked{background:#6366f1;border-color:#818cf8;box-shadow:0 0 0 3px #6366f133}
    .ui input[type=checkbox]:checked::before{transform:rotate(-45deg) scale(1)}
    .ui input[type=checkbox]:active{transform:scale(.9)}
    .ui label.row{cursor:pointer}
    .ui table{width:100%;border-collapse:collapse}
    .ui th,.ui td{padding:8px;text-align:left;border-bottom:1px solid #ffffff14}
    .ui .row{display:flex;justify-content:space-between;align-items:center;gap:8px}
    .ui .tag{padding:2px 8px;border-radius:99px;background:#22c55e26;color:#4ade80}
  `.trim();
  function add(key, title, group, markup, css = "") {
    const id = "ui-" + key, html = `<div class="ui ${id}">${markup}</div>`, full = BASE + "\n" + css.replaceAll("&", "." + id);
    const react = `export function Demo() {\n  return (<>\n    <style>{${JSON.stringify(full)}}</style>\n    <div dangerouslySetInnerHTML={{ __html: ${JSON.stringify(html)} }} />\n  </>);\n}`;
    const description = "Componente de interfaz listo para copiar y adaptar.";
    BUILTIN_ANIMATIONS.push({ id, title, category: "UI · " + group, tech: "CSS", pro: false, description, howTo: "HTML semántico y CSS; cambia textos y colores a tu gusto.", hook: "none", preview: `<style>${full}</style>${html}`, html, css: full, react });
  }
  const table = (head, rows) => `<div class="box"><table><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table></div>`;
  add("tabla", "Tabla simple", "Tablas", table(["Nombre", "Rol"], [["Ana", "Diseño"], ["Luis", "Código"], ["Eva", "Producto"]]));
  add("movimientos", "Tabla de movimientos", "Tablas", table(["Concepto", "Monto"], [["Nómina", '<span class="tag">+$900</span>'], ["Renta", "-$400"], ["Café", "-$4"]]));
  add("zebra", "Tabla con franjas", "Tablas", table(["Producto", "Stock"], [["Playera", 24], ["Taza", 8], ["Gorra", 15], ["Bolsa", 3]]), "& tr:nth-child(odd){background:#ffffff0a}& tr:hover{background:#6366f140}");
  add("metrica", "Tarjeta de métrica", "Recuadros", '<div class="box"><small>Ventas del mes</small><h2>$12,480</h2><span class="tag">+8.2%</span></div>');
  add("producto", "Tarjeta de producto", "Recuadros", '<div class="box"><div class="img"></div><p>Audífonos</p><div class="row"><b>$59</b><button>Agregar</button></div></div>', "& .img{height:90px;border-radius:10px;background:linear-gradient(135deg,#6366f1,#22d3ee)}");
  add("perfil", "Tarjeta de perfil", "Recuadros", '<div class="box row"><div class="av">AL</div><div style="flex:1"><b>Ana López</b><br><small>Diseñadora UX</small></div><button>Seguir</button></div>', "& .av{width:42px;height:42px;border-radius:50%;background:#7c3aed;display:grid;place-items:center}");
  add("precio", "Tarjeta de precios", "Recuadros", '<div class="box"><small>Plan Pro</small><h2>$9 <small>/ mes</small></h2><p>✓ Proyectos ilimitados<br>✓ Soporte</p><button style="width:100%">Elegir plan</button></div>');
  add("aviso", "Recuadro de aviso", "Recuadros", '<div class="box"><b>Revisa tus datos</b><br><small>Falta confirmar tu correo.</small></div>', "& .box{border-left:4px solid #facc15}");
  add("vacio", "Estado vacío", "Recuadros", '<div class="box"><b>Aún no hay proyectos</b><p><small>Crea el primero para empezar.</small></p><button>Nuevo proyecto</button></div>', "& .box{text-align:center;border-style:dashed;padding:28px}");
  add("login", "Inicio de sesión", "Formularios", '<div class="box"><b>Entrar</b><input type="email" placeholder="Correo"><input type="password" placeholder="Contraseña"><button style="width:100%">Continuar</button></div>');
  add("contacto", "Formulario de contacto", "Formularios", '<div class="box"><input placeholder="Nombre"><input placeholder="Correo"><input placeholder="Mensaje"><button>Enviar</button></div>');
  add("ajustes", "Lista de ajustes", "Formularios", '<div class="box"><div class="settings-head"><b>Preferencias</b><small>Personaliza cómo funciona tu cuenta.</small></div>' + ["Notificaciones", "Modo oscuro", "Boletín"].map((t, i) => `<label class="row"><span>${t}</span><input type="checkbox"${i === 0 ? " checked" : ""}></label>`).join("") + "</div>", "& .settings-head{display:flex;flex-direction:column;gap:4px;margin-bottom:10px}& .settings-head b{font-size:14px}& label{padding:8px 0}& label+label{border-top:1px solid #ffffff12}");
  add("navbar", "Barra de navegación", "Navegación", '<nav class="box row"><b>Marca</b><span>Inicio</span><span>Planes</span><button>Entrar</button></nav>');
  add("lateral", "Menú lateral", "Navegación", '<nav class="box"><a class="on">Resumen</a><a>Clientes</a><a>Reportes</a><a>Ajustes</a></nav>', "& a{display:block;padding:8px 10px;border-radius:8px}& a.on,& a:hover{background:#ffffff14}");
  add("migas", "Migas de pan", "Navegación", '<nav class="box">Inicio <small>/</small> Tienda <small>/</small> <b>Gorras</b></nav>');
  add("modal", "Ventana de confirmación", "Ventanas", '<div class="box" role="dialog"><b>¿Eliminar archivo?</b><p><small>No se puede deshacer.</small></p><div class="row" style="justify-content:flex-end"><button class="no">Cancelar</button><button class="si">Eliminar</button></div></div>', "& .box{box-shadow:0 20px 50px #000}& .no{background:#3f3f46;color:#fff}& .si{background:#dc2626;color:#fff}");
  add("notificacion", "Notificación", "Ventanas", '<div class="box row"><span class="tag">✓</span><span style="flex:1">Cambios guardados</span><small>ahora</small></div>');
  add("tooltip", "Globo de ayuda", "Ventanas", '<div style="text-align:center"><span class="tip">Guarda con Ctrl+S</span><button>Guardar</button></div>', "& .tip{display:block;width:max-content;margin:0 auto 8px;padding:6px 10px;border-radius:8px;background:#27272a;opacity:0;transition:.2s}&:hover .tip{opacity:1}");
  /* 41 diseños más, en versión oscura y clara */
  const box = (s) => `<div class="box">${s}</div>`, btns = (...t) => `<div class="row">${t.map((x) => `<button>${x}</button>`).join("")}</div>`;
  const list = (...r) => box(r.map(([a, b]) => `<div class="row li"><span>${a}</span><small>${b}</small></div>`).join(""));
  const bar = (n) => `<div class="bar"><i style="width:${n}%"></i></div>`;
  const BAR = "& .bar{height:8px;border-radius:9px;background:#71717a44;overflow:hidden;margin:6px 0 12px}& .bar i{display:block;height:100%;background:#6366f1}& .li{padding:7px 0}";
  const more = [
    ["Recuadros", "Pronóstico semanal", box('<b>Pronóstico</b><div class="row"><span>Lun 24°</span><span>Mar 22°</span><span>Mié 19°</span></div>')],
    ["Tablas", "Tabla de pedidos", table(["Pedido", "Estado"], [["#104", '<span class="tag">Enviado</span>'], ["#105", "Pendiente"]])],
    ["Tablas", "Tabla de usuarios", table(["Usuario", "Plan", ""], [["Ana", "Pro", "Editar"], ["Leo", "Gratis", "Editar"]])],
    ["Tablas", "Tabla de posiciones", table(["#", "Equipo", "Pts"], [[1, "Norte", 31], [2, "Sur", 27], [3, "Centro", 22]])],
    ["Tablas", "Comparativa de planes", table(["Función", "Gratis", "Pro"], [["Proyectos", 1, "∞"], ["Soporte", "—", "✓"]])],
    ["Tablas", "Tabla de horarios", table(["Hora", "Lun", "Mar"], [["9:00", "Diseño", "—"], ["11:00", "—", "Código"]])],
    ["Tablas", "Factura resumida", table(["Concepto", "Importe"], [["Diseño", "$300"], ["Hosting", "$20"], ["<b>Total</b>", "<b>$320</b>"]])],
    ["Recuadros", "Saldo de cuenta", box('<small>Saldo disponible</small><h2>$3,250.00</h2>' + btns("Enviar", "Recibir"))],
    ["Recuadros", "Meta de ahorro", box("<b>Vacaciones</b><br><small>$600 de $1,000</small>" + bar(60))],
    ["Recuadros", "Testimonio", box("<p>“Encontré justo el componente que buscaba.”</p><b>Marta R.</b> <small>Desarrolladora</small>")],
    ["Recuadros", "Artículo de blog", box('<div style="height:70px;border-radius:8px;background:#6366f1"></div><p><b>Guía de espaciado</b></p><small>5 min de lectura</small>')],
    ["Recuadros", "Evento", box('<div class="row"><h2>14<br><small>MAR</small></h2><div><b>Taller de UX</b><br><small>18:00, en línea</small></div><button>Ir</button></div>')],
    ["Recuadros", "Reproductor de audio", box("<b>Pista 03</b><br><small>Artista</small>" + bar(35) + btns("Anterior", "Pausa", "Siguiente"))],
    ["Recuadros", "Receta", box("<b>Sopa de tomate</b><br><small>30 min · 4 porciones</small><p>1. Asa · 2. Licúa · 3. Hierve</p>")],
    ["Recuadros", "Vuelo", box('<div class="row"><h2>MEX</h2><small>2 h 10 min</small><h2>CUN</h2></div><small>Puerta 12 · Asiento 8A</small>')],
    ["Recuadros", "Curso en progreso", box("<b>CSS desde cero</b><br><small>Lección 6 de 10</small>" + bar(60) + btns("Continuar"))],
    ["Recuadros", "Lista de actividad", list(["Ana subió un archivo", "2 min"], ["Leo comentó", "1 h"], ["Eva se unió", "ayer"])],
    ["Recuadros", "Uso de almacenamiento", box("<b>Almacenamiento</b>" + bar(82) + "<small>8.2 GB de 10 GB</small>")],
    ["Recuadros", "Calificaciones", box("<h2>4.6 ★</h2>" + [5, 4, 3].map((n, i) => `<small>${n} estrellas</small>` + bar(70 - i * 25)).join(""))],
    ["Formularios", "Registro", box('<b>Crear cuenta</b><input placeholder="Nombre"><input placeholder="Correo"><input type="password" placeholder="Contraseña">' + btns("Registrarme"))],
    ["Formularios", "Pago con tarjeta", box('<b>Pago</b><input placeholder="Número de tarjeta"><div class="row"><input placeholder="MM/AA"><input placeholder="CVC"></div>' + btns("Pagar $59"))],
    ["Formularios", "Buscador con filtros", box('<input type="search" placeholder="Buscar">' + btns("Todo", "Nuevos", "Ofertas"))],
    ["Formularios", "Dirección de envío", box('<input placeholder="Calle y número"><input placeholder="Colonia"><div class="row"><input placeholder="CP"><input placeholder="Ciudad"></div>')],
    ["Formularios", "Comentario", box('<b>Deja tu opinión</b><textarea rows="3" placeholder="Escribe aquí" style="width:100%;margin:8px 0"></textarea>' + btns("Publicar"))],
    ["Formularios", "Suscripción", box('<b>Boletín semanal</b><div class="row"><input placeholder="Correo"><button>Unirme</button></div>')],
    ["Formularios", "Reserva", box('<b>Reservar mesa</b><input type="date"><input type="time"><input type="number" min="1" placeholder="Personas">' + btns("Reservar"))],
    ["Formularios", "Carga de archivo", box('<b>Sube tu logo</b><input type="file"><small>PNG o SVG, máximo 2 MB</small>')],
    ["Navegación", "Pestañas", box(btns("General", "Seguridad", "Pagos") + "<p>Contenido de la pestaña.</p>")],
    ["Navegación", "Paginador", box(btns("‹", "1", "2", "3", "›"))],
    ["Navegación", "Barra inferior móvil", box('<div class="row"><span>● Inicio</span><span>○ Buscar</span><span>○ Perfil</span></div>')],
    ["Navegación", "Pasos de compra", box('<div class="row"><b>1 Carrito</b><small>2 Envío</small><small>3 Pago</small></div>' + bar(33))],
    ["Navegación", "Pie de página", box('<div class="row"><b>Marca</b><small>Ayuda</small><small>Privacidad</small><small>Contacto</small></div>')],
    ["Navegación", "Menú desplegable", box("<details><summary>Mi cuenta</summary><p>Perfil</p><p>Ajustes</p><p>Salir</p></details>")],
    ["Navegación", "Preguntas frecuentes", box("<details><summary>¿Es gratis?</summary><p>Sí.</p></details><details><summary>¿Puedo copiar el código?</summary><p>Claro.</p></details>")],
    ["Ventanas", "Aviso de cookies", box("<p>Usamos cookies para mejorar tu visita.</p>" + btns("Aceptar", "Rechazar"))],
    ["Ventanas", "Alerta de éxito", box('<span class="tag">✓ Listo</span> Pago recibido')],
    ["Ventanas", "Alerta de error", box('<b style="color:#ef4444">No se pudo guardar</b><p><small>Revisa tu conexión.</small></p>' + btns("Reintentar"))],
    ["Ventanas", "Invitar personas", box('<b>Invitar al equipo</b><input placeholder="correo@ejemplo.com">' + btns("Cancelar", "Enviar"))],
    ["Ventanas", "Bienvenida", box("<h2>Te damos la bienvenida</h2><p><small>Configura tu espacio en 3 pasos.</small></p>" + btns("Empezar"))],
    ["Ventanas", "Panel de filtros", box('<b>Filtros</b><p><label><input type="checkbox"> En oferta</label></p><input type="range">' + btns("Aplicar"))],
    ["Ventanas", "Actualización disponible", box('<div class="row"><span>Versión 2.0 disponible</span><button>Actualizar</button></div>')],
  ];
  const LIGHT = "& .box{background:#fff;color:#18181b;border-color:#e4e4e7}& small{color:#71717a}& button{background:#18181b;color:#fff}& input,& textarea{background:#f4f4f5;color:#18181b;border-color:#d4d4d8}& .tag{color:#15803d}";
  more.forEach(([group, title, markup], i) => {
    add("x" + i, title, group, markup, BAR);
    add("x" + i + "-claro", title + " (claro)", group, markup, BAR + LIGHT);
  });
})();
