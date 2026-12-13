// ===== atalhos e funcoes pequenas usadas no projeto inteiro =====

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const day = () => new Date().toLocaleDateString('sv');
