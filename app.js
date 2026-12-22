const $ = (id) => document.getElementById(id);

// Perfil
$("bio").textContent = PERFIL.bio;
$("insta").href = PERFIL.instagram;
$("github").href = PERFIL.github;
$("linkedin").href = PERFIL.linkedin;

// Links
function render(filtro = "") {
  const termo = filtro.trim().toLowerCase();
  const lista = $("links");
  lista.innerHTML = "";

  const visiveis = PROJETOS.filter((p) =>
    `${p.titulo} ${p.descricao || ""} ${p.tag || ""}`.toLowerCase().includes(termo)
  );

  visiveis.forEach((p, i) => {
    const li = document.createElement("li");
    li.style.animationDelay = `${i * 60}ms`;

    const a = document.createElement("a");
    a.href = p.url;
    a.target = "_blank";
    a.rel = "noopener";

    const texto = document.createElement("span");
    texto.className = "texto";

    if (p.tag) {
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = p.tag;
      texto.appendChild(tag);
    }

    const t = document.createElement("strong");
    t.textContent = p.titulo;
    texto.appendChild(t);

    if (p.descricao) {
      const d = document.createElement("small");
      d.textContent = p.descricao;
      texto.appendChild(d);
    }

    const seta = document.createElement("span");
    seta.className = "seta";
    seta.setAttribute("aria-hidden", "true");
    seta.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

    a.append(texto, seta);
    li.appendChild(a);
    lista.appendChild(li);
  });

  $("vazio").hidden = visiveis.length > 0;
}

// A busca só aparece quando a lista começa a ficar grande
if (PROJETOS.length < 7) $("busca").hidden = true;
$("busca").addEventListener("input", (e) => render(e.target.value));

render();
