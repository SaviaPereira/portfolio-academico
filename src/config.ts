/** Um único e-mail para contato no portfólio e para o login fixo (demo). */
const MEU_EMAIL = 'saviapereiracoelho@gmail.com' as const

/** Edite estes campos com seus dados reais. */
export const profile = {
  nome: 'Savia Pereira',
  titulo: 'Analista de Monitoramento',
  subtitulo: 'Monitoramento de sistemas · Observabilidade · SLIs/SLOs',
  email: MEU_EMAIL,
  linkedin: 'www.linkedin.com/in/sávia-pereira-coelho-077b26263',
  cidade: 'Brasil',
  projetoAcademico:
    'Projeto acadêmico — Tópicos Especiais em Tecnologia e Mercado',
} as const

/**
 * Credenciais fixas no front-end (apenas demonstração académica).
 * Utilizador = mesmo e-mail do portfólio · senha fictícia.
 */
export const portfolioLogin = {
  emailOuUsuario: MEU_EMAIL,
  senha: '1234',
} as const
