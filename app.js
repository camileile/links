const $ = (id) => document.getElementById(id);

// Perfil
$("nome").textContent = PERFIL.nome;
$("bio").textContent = PERFIL.bio;
$("insta").href = PERFIL.instagram;
document.title = `${PERFIL.nome} · links`;

if (PERFIL.avatar) {
  const img = document.createElement("img");
  img.src = PERFIL.avatar;
  img.alt = PERFIL.nome;
  $("avatar").appendChild(img);
} else {
  $("avatar").textContent = PERFIL.nome.trim().charAt(0).toUpperCase();
}

// Links
const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
function formatarData(d) {
  if (!d) return "";
  const [ano, mes] = d.split("-");
  return mes ? `${MESES[Number(mes) - 1]} ${ano}` : ano;
}

function render(filtro = "") {
  const termo = filtro.trim().toLowerCase();
  const lista = $("links");
  lista.innerHTML = "";

  const visiveis = PROJETOS.filter((p) =>
    `${p.titulo} ${p.descricao || ""}`.toLowerCase().includes(termo)
  );

  for (const p of visiveis) {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = p.url;
    a.target = "_blank";
    a.rel = "noopener";

    const emoji = document.createElement("span");
    emoji.className = "emoji";
    emoji.textContent = p.emoji || "🔗";

    const texto = document.createElement("span");
    texto.className = "texto";
    const t = document.createElement("strong");
    t.textContent = p.titulo;
    texto.appendChild(t);
    if (p.descricao) {
      const d = document.createElement("small");
      d.textContent = p.descricao;
      texto.appendChild(d);
    }

    const data = document.createElement("span");
    data.className = "data";
    data.textContent = formatarData(p.data);

    a.append(emoji, texto, data);
    li.appendChild(a);
    lista.appendChild(li);
  }

  $("vazio").hidden = visiveis.length > 0;
}

// A busca só aparece quando a lista começa a ficar grande
if (PROJETOS.length < 6) $("busca").hidden = true;
$("busca").addEventListener("input", (e) => render(e.target.value));

render();
