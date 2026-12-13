// ===== camada de servicos: hoje salva no localStorage, depois e so trocar por Supabase/PostgreSQL =====

/* Camada de serviço: trocar por Supabase/PostgreSQL mantendo a mesma interface */
const Svc = { k: 'devquest.v1', get() {
    try {
      return JSON.parse(localStorage.getItem(this.k));
    }
    catch (e) {
      return null;
    }
  }, set(s) {
    try {
      localStorage.setItem(this.k, JSON.stringify(s));
    }
    catch (e) {
    }
  }, reset() {
    try {
      localStorage.removeItem(this.k);
    }
    catch (e) {
    }
  } };
