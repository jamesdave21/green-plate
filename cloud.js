/* Adapter Supabase untuk Green Plate.
   Kalau supabase-config.js kosong, semua fungsi di sini tidak aktif
   dan aplikasi tetap memakai penyimpanan lokal seperti biasa. */

const Cloud = (() => {
  const cfg = window.SUPABASE_CONFIG || {};
  const enabled = Boolean(cfg.url && cfg.anonKey && window.supabase && window.supabase.createClient);
  const client = enabled ? window.supabase.createClient(cfg.url, cfg.anonKey) : null;

  let pending = {};
  let timer = null;

  function mapUser(user) {
    if (!user) return null;
    const meta = user.user_metadata || {};
    const email = user.email || "";
    const fallback = email ? email.split("@")[0] : "pengguna";
    return {
      id: user.id,
      name: meta.name || fallback,
      username: meta.username || fallback,
      email
    };
  }

  function terjemahError(message) {
    const m = String(message || "").toLowerCase();
    if (m.includes("invalid login")) return "Email atau kata sandi salah.";
    if (m.includes("already registered") || m.includes("already been registered")) {
      return "Email sudah terdaftar. Silakan masuk.";
    }
    if (m.includes("password should be")) return "Kata sandi minimal 6 karakter.";
    if (m.includes("unable to validate email")) return "Format email tidak valid.";
    if (m.includes("email not confirmed")) {
      return "Email belum dikonfirmasi. Cek inbox, atau matikan konfirmasi email di Supabase.";
    }
    if (m.includes("rate limit")) return "Terlalu banyak percobaan. Coba lagi sebentar.";
    return "Gagal: " + message;
  }

  async function signUp({ name, username, email, password }) {
    const { data, error } = await client.auth.signUp({
      email,
      password,
      options: { data: { name, username } }
    });
    if (error) return { error: terjemahError(error.message) };
    return {
      user: data.user ? mapUser(data.user) : null,
      needsConfirm: !data.session
    };
  }

  async function signIn(email, password) {
    const { data, error } = await client.auth.signInWithPassword({ email, password });
    if (error) return { error: terjemahError(error.message) };
    return { user: mapUser(data.user) };
  }

  async function signOut() {
    try {
      await client.auth.signOut();
    } catch {
      /* abaikan */
    }
  }

  async function getSessionUser() {
    try {
      const { data } = await client.auth.getSession();
      return data && data.session ? mapUser(data.session.user) : null;
    } catch {
      return null;
    }
  }

  async function pullState() {
    const user = await getSessionUser();
    if (!user) return null;
    const { data, error } = await client
      .from("greenplate_state")
      .select("*")
      .eq("user_id", user.id)
      .maybeSingle();
    if (error) return null;
    return data;
  }

  function schedulePush(partial) {
    if (!enabled) return;
    pending = { ...pending, ...partial };
    clearTimeout(timer);
    timer = setTimeout(flush, 800);
  }

  async function flush() {
    const user = await getSessionUser();
    if (!user) {
      pending = {};
      return;
    }
    const payload = { user_id: user.id, updated_at: new Date().toISOString(), ...pending };
    pending = {};
    await client.from("greenplate_state").upsert(payload, { onConflict: "user_id" });
  }

  async function listRecipes() {
    const { data, error } = await client
      .from("greenplate_recipes")
      .select("data")
      .order("created_at", { ascending: false });
    if (error) return null;
    return (data || []).map((row) => row.data).filter(Boolean);
  }

  async function upsertRecipe(recipe) {
    const user = await getSessionUser();
    if (!user) return;
    await client.from("greenplate_recipes").upsert(
      {
        id: recipe.id,
        user_id: user.id,
        author_name: recipe.authorName || user.name,
        author_username: recipe.authorUsername || user.username,
        data: recipe,
        created_at: recipe.createdAt || new Date().toISOString()
      },
      { onConflict: "id" }
    );
  }

  async function deleteRecipe(id) {
    const user = await getSessionUser();
    if (!user) return;
    await client.from("greenplate_recipes").delete().eq("id", id).eq("user_id", user.id);
  }

  return {
    enabled,
    signUp,
    signIn,
    signOut,
    getSessionUser,
    pullState,
    schedulePush,
    listRecipes,
    upsertRecipe,
    deleteRecipe
  };
})();
