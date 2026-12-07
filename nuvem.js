(function () {
  // ===== PREENCHA DEPOIS DE CRIAR O PROJETO NO SUPABASE =====
  const SUPABASE_URL = "";   // ex.: https://abcdxyz.supabase.co
  const SUPABASE_KEY = "";   // chave "anon" / "publishable" (NUNCA a service_role)
  // ===========================================================

  const KEY = "trivia-estudo.v2";
  const card = document.querySelector("main.card");
  const setOrig = Storage.prototype.setItem;
  const gravarLocal = (v) => { try { setOrig.call(localStorage, KEY, v); } catch (e) {} };
  const lerLocal = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };

  function iniciarApp() {
    card.hidden = false;
    const s = document.createElement("script");
    s.src = "app.js";
    document.body.appendChild(s);
  }

  // Sem configuração: funciona só com o armazenamento do navegador
  if (!SUPABASE_URL || !SUPABASE_KEY || !window.supabase) { iniciarApp(); return; }

  const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
  let pronto = false, timer = null;
  card.hidden = true;

  // barra de conta no topo
  const status = document.createElement("span");
  const sair = document.createElement("button");
  sair.className = "link"; sair.textContent = "Sair";
  const conta = document.createElement("div");
  conta.className = "conta"; conta.append(status, sair);
  document.querySelector(".top").insertBefore(conta, document.getElementById("stats"));
  const setStatus = (t) => (status.textContent = t);

  async function enviar(valor) {
    setStatus("☁️ salvando…");
    try {
      const { data } = await sb.auth.getSession();
      if (!data.session) throw new Error("sem sessão");
      const { error } = await sb.from("banco").upsert({
        user_id: data.session.user.id,
        dados: JSON.parse(valor),
        atualizado: new Date().toISOString()
      });
      if (error) throw error;
      setStatus("☁️ salvo");
    } catch (e) { console.error(e); setStatus("⚠️ não sincronizou"); }
  }

  // toda vez que o app.js salvar no navegador, copiamos para a nuvem
  Storage.prototype.setItem = function (k, v) {
    setOrig.call(this, k, v);
    if (pronto && this === localStorage && k === KEY) {
      clearTimeout(timer);
      timer = setTimeout(() => enviar(v), 400);
    }
  };

  async function sincronizar() {
    setStatus("☁️ sincronizando…");
    const { data, error } = await sb.from("banco").select("dados").maybeSingle();
    const local = lerLocal();
    if (!error && data && data.dados && Object.keys(data.dados).length) {
      gravarLocal(JSON.stringify(data.dados));        // nuvem manda
    } else if (!error && local) {
      await enviar(local);                            // 1ª vez: sobe o que já existe no navegador
    }
    pronto = !error;
    setStatus(error ? "⚠️ offline" : "☁️ sincronizado");
    const l = document.querySelector(".login"); if (l) l.remove();
    iniciarApp();
  }

  function mostrarLogin() {
    const el = document.createElement("div");
    el.className = "login";
    el.innerHTML = `
      <form class="login-box">
        <h2>Trivia <span>de Estudo</span></h2>
        <p class="lead">Entre para guardar seu banco na nuvem e usar em qualquer aparelho.</p>
        <label class="campo">E-mail<input class="inp" type="email" name="email" required autocomplete="email"></label>
        <label class="campo">Senha<input class="inp" type="password" name="senha" required minlength="6" autocomplete="current-password"></label>
        <div class="linha-btn">
          <button class="btn primario" type="submit">Entrar</button>
          <button class="btn" type="button" data-a="criar">Criar conta</button>
        </div>
        <p class="login-msg" role="status"></p>
        <p class="mini"><button class="link" type="button" data-a="local">Continuar sem conta (só neste navegador)</button></p>
      </form>`;
    document.body.appendChild(el);
    const form = el.querySelector("form"), msg = el.querySelector(".login-msg");
    const cred = () => ({ email: form.email.value.trim(), password: form.senha.value });

    form.addEventListener("submit", async (e) => {
      e.preventDefault(); msg.textContent = "Entrando…";
      const { error } = await sb.auth.signInWithPassword(cred());
      if (error) msg.textContent = "Não foi possível entrar: " + error.message;
      else sincronizar();
    });
    el.querySelector('[data-a="criar"]').addEventListener("click", async () => {
      if (!form.reportValidity()) return;
      msg.textContent = "Criando conta…";
      const { data, error } = await sb.auth.signUp(cred());
      if (error) msg.textContent = "Erro: " + error.message;
      else if (data.session) sincronizar();
      else msg.textContent = "Conta criada! Confirme o e-mail que você recebeu e depois clique em Entrar.";
    });
    el.querySelector('[data-a="local"]').addEventListener("click", () => {
      el.remove(); conta.hidden = true; iniciarApp();
    });
  }

  sair.addEventListener("click", async () => {
    await sb.auth.signOut();
    try { localStorage.removeItem(KEY); } catch (e) {}
    location.reload();
  });

  sb.auth.getSession().then(({ data }) => (data.session ? sincronizar() : mostrarLogin()));
})();