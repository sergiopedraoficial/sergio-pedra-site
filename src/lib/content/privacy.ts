export interface PrivacySection {
  heading: string;
  paragraphs: string[];
}

export const privacySections: PrivacySection[] = [
  {
    heading: "Quais dados coletamos",
    paragraphs: [
      "Coletamos apenas os dados que você informa voluntariamente no formulário de contato deste site: nome, email e mensagem. Não coletamos dados sensíveis nem solicitamos informações além do necessário para responder ao seu contato.",
    ],
  },
  {
    heading: "Como usamos seus dados",
    paragraphs: [
      "Os dados enviados pelo formulário de contato são usados exclusivamente para responder à sua mensagem ou solicitação de mentoria. Não usamos esses dados para outra finalidade sem o seu conhecimento.",
    ],
  },
  {
    heading: "Cookies e analytics",
    paragraphs: [
      "Este site pode usar o Google Analytics para entender como os visitantes usam as páginas, o que envolve cookies. Esses cookies só são ativados depois que você consente no aviso exibido na primeira visita. Você pode revogar o consentimento a qualquer momento limpando os cookies do seu navegador ou ajustando as preferências de privacidade dele.",
    ],
  },
  {
    heading: "Compartilhamento com terceiros",
    paragraphs: [
      "Os dados do formulário de contato são processados por um serviço externo apenas para viabilizar a entrega do email até nós. Não vendemos nem compartilhamos seus dados com terceiros para fins de marketing.",
    ],
  },
  {
    heading: "Por quanto tempo guardamos seus dados",
    paragraphs: [
      "Guardamos os dados do formulário de contato apenas pelo tempo necessário para atender à sua solicitação, podendo ser removidos a qualquer momento mediante pedido.",
    ],
  },
  {
    heading: "Seus direitos",
    paragraphs: [
      "De acordo com a Lei Geral de Proteção de Dados (LGPD), você tem direito a confirmar se tratamos seus dados, acessá-los, corrigi-los, solicitar anonimização ou eliminação, solicitar portabilidade e revogar o consentimento dado a qualquer momento.",
    ],
  },
  {
    heading: "Como exercer seus direitos",
    paragraphs: [
      "Para exercer qualquer um desses direitos ou tirar dúvidas sobre o tratamento dos seus dados, entre em contato pelos canais listados na seção de contato do site.",
    ],
  },
  {
    heading: "Alterações a esta política",
    paragraphs: [
      "Esta política pode ser atualizada periodicamente. Recomendamos revisitar esta página de tempos em tempos para acompanhar eventuais mudanças.",
    ],
  },
];
