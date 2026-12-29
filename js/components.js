/* Componentes UI. Se suman al catálogo con categorías "UI · ..." */
(() => {
  const BASE = ".ui{width:100%;max-width:320px;margin:auto;font-size:13px;color:#f4f4f5;text-align:left}.ui *{box-sizing:border-box}.ui .box{background:#18181b;border:1px solid #ffffff1f;border-radius:14px;padding:16px}.ui small{color:#a1a1aa}.ui button{border:0;border-radius:8px;padding:8px 14px;background:#fff;color:#000;font-weight:600;cursor:pointer}.ui input{width:100%;padding:9px;margin:4px 0;border-radius:8px;border:1px solid #ffffff2b;background:#0f0f12;color:#fff}.ui table{width:100%;border-collapse:collapse}.ui th,.ui td{padding:8px;text-align:left;border-bottom:1px solid #ffffff14}.ui .row{display:flex;justify-content:space-between;align-items:center;gap:8px}.ui .tag{padding:2px 8px;border-radius:99px;background:#22c55e26;color:#4ade80}";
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
  add("ajustes", "Lista de ajustes", "Formularios", '<div class="box">' + ["Notificaciones", "Modo oscuro", "Boletín"].map((t) => `<label class="row"><span>${t}</span><input type="checkbox" style="width:auto"></label>`).join("") + "</div>", "& label{padding:8px 0}");
  add("navbar", "Barra de navegación", "Navegación", '<nav class="box row"><b>Marca</b><span>Inicio</span><span>Planes</span><button>Entrar</button></nav>');
  add("lateral", "Menú lateral", "Navegación", '<nav class="box"><a class="on">Resumen</a><a>Clientes</a><a>Reportes</a><a>Ajustes</a></nav>', "& a{display:block;padding:8px 10px;border-radius:8px}& a.on,& a:hover{background:#ffffff14}");
  add("migas", "Migas de pan", "Navegación", '<nav class="box">Inicio <small>/</small> Tienda <small>/</small> <b>Gorras</b></nav>');
  add("modal", "Ventana de confirmación", "Ventanas", '<div class="box" role="dialog"><b>¿Eliminar archivo?</b><p><small>No se puede deshacer.</small></p><div class="row" style="justify-content:flex-end"><button class="no">Cancelar</button><button class="si">Eliminar</button></div></div>', "& .box{box-shadow:0 20px 50px #000}& .no{background:#3f3f46;color:#fff}& .si{background:#dc2626;color:#fff}");
  add("notificacion", "Notificación", "Ventanas", '<div class="box row"><span class="tag">✓</span><span style="flex:1">Cambios guardados</span><small>ahora</small></div>');
  add("tooltip", "Globo de ayuda", "Ventanas", '<div style="text-align:center"><span class="tip">Guarda con Ctrl+S</span><button>Guardar</button></div>', "& .tip{display:block;width:max-content;margin:0 auto 8px;padding:6px 10px;border-radius:8px;background:#27272a;opacity:0;transition:.2s}&:hover .tip{opacity:1}");
})();
