import type { ReactNode } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type LegalDoc = "terms" | "privacy";

interface LegalModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  doc: LegalDoc | null;
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-2">
      <h3 className="text-[13px] sm:text-sm font-bold text-purple-800 tracking-wide break-words">
        {title}
      </h3>
      <div className="space-y-2 text-[13px] sm:text-sm text-gray-600 leading-relaxed break-words">
        {children}
      </div>
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc pl-4 sm:pl-5 space-y-1.5 marker:text-purple-500">
      {items.map((item, index) => (
        <li key={index} className="break-words [overflow-wrap:anywhere]">
          {item}
        </li>
      ))}
    </ul>
  );
}

const SHARED_SECTIONS: { title: string; items: string[] }[] = [
  {
    title: "1. OBJETO DA PLATAFORMA",
    items: [
      "A Plataforma consiste em ferramenta tecnológica destinada à organização, categorização e visualização de informações financeiras pessoais, mediante inserção manual de dados ou envio de documentos e imagens pelo Usuário.",
      "A Plataforma utiliza recursos de inteligência artificial e automação para: identificar despesas a partir de imagens de notas fiscais, recibos ou faturas; classificar gastos por categorias (ex.: alimentação, transporte, lazer); consolidar receitas e despesas informadas; gerar relatórios, gráficos e análises comportamentais; apresentar sugestões automatizadas de organização financeira.",
      "A Plataforma não realiza movimentações bancárias, não acessa contas financeiras e não presta serviços bancários, de investimento, crédito ou consultoria financeira personalizada.",
    ],
  },
  {
    title: "2. NATUREZA MERAMENTE INFORMATIVA DAS ANÁLISES",
    items: [
      "As análises, alertas, estimativas, previsões e sugestões apresentadas pela Plataforma: são geradas automaticamente por algoritmos; possuem caráter exclusivamente educativo, informativo e auxiliar; não constituem aconselhamento financeiro, contábil, jurídico ou de investimento.",
      "O Usuário reconhece que: decisões financeiras são de sua exclusiva responsabilidade; qualquer ação tomada com base nas informações da Plataforma ocorre por sua conta e risco.",
      "O Fornecedor não garante resultados financeiros, economia, redução de gastos ou melhoria patrimonial.",
    ],
  },
  {
    title: "3. RESPONSABILIDADE PELAS INFORMAÇÕES INSERIDAS",
    items: [
      "Todos os dados inseridos na Plataforma são fornecidos diretamente pelo Usuário, que declara: serem verdadeiros, completos e atualizados; possuir legitimidade para inseri-los.",
      "O Fornecedor: não valida, audita ou verifica a exatidão das informações; processa os dados confiando na boa-fé do Usuário.",
      "Informações incorretas, incompletas ou desatualizadas poderão gerar análises imprecisas, não sendo o Fornecedor responsável por quaisquer consequências.",
    ],
  },
  {
    title: "4. USO DE IMAGENS E DOCUMENTOS",
    items: [
      "O Usuário poderá enviar imagens de documentos financeiros, como: notas fiscais; recibos; faturas de cartão; comprovantes de pagamento.",
      "Tais arquivos serão processados por tecnologia de reconhecimento automatizado para extração de dados financeiros a partir do lançamento da informação por whatsapp.",
      "O Usuário declara possuir autorização para compartilhar tais documentos e se responsabiliza por eventual envio indevido de dados de terceiros.",
    ],
  },
  {
    title: "5. FUNCIONALIDADE DE GESTÃO FINANCEIRA COMPARTILHADA",
    items: [
      "A Plataforma permite o compartilhamento de acesso entre Usuários para gestão financeira conjunta (ex.: cônjuges, companheiros, familiares ou terceiros autorizados).",
      "O compartilhamento somente ocorrerá mediante: convite formal dentro da Plataforma; e aceite expresso do Usuário convidado.",
      "Ao autorizar o compartilhamento, o Usuário reconhece que o terceiro poderá: visualizar informações financeiras; inserir ou editar dados; gerar relatórios conjuntos.",
      "O Fornecedor não se responsabiliza por: conflitos decorrentes do uso compartilhado; decisões tomadas por qualquer dos Usuários; utilização indevida das informações por pessoas autorizadas.",
      "A revogação do acesso poderá ser feita a qualquer momento pelo Usuário concedente.",
    ],
  },
  {
    title: "6. LIMITAÇÃO DE RESPONSABILIDADE",
    items: [
      "O Fornecedor não será responsável por: decisões financeiras tomadas pelo Usuário; prejuízos decorrentes de interpretação das análises; falhas originadas de dados inseridos incorretamente; expectativas subjetivas de economia ou desempenho financeiro.",
      "A Plataforma é disponibilizada como ferramenta de apoio organizacional, e não como substituta de planejamento profissional.",
      "Em nenhuma hipótese o Fornecedor responderá por lucros cessantes, danos indiretos ou perdas financeiras decorrentes do uso da Plataforma.",
    ],
  },
  {
    title: "7. ASSINATURA E CONDIÇÕES DE USO",
    items: [
      "O acesso à Plataforma é disponibilizado mediante assinatura, conforme plano contratado.",
      "Cartão de crédito: cobrança recorrente automática após o período gratuito (trial) de 7 dias. O Usuário pode cancelar a renovação a qualquer momento; em caso de cancelamento, a assinatura permanece válida até o fim do período já pago e não há reembolso proporcional do período em curso.",
      "PIX: pagamento avulso que libera 30 (trinta) dias corridos de acesso a partir da confirmação. Não há renovação automática — ao final dos 30 dias, o Usuário deverá gerar nova cobrança PIX dentro da Plataforma para continuar utilizando o serviço.",
      "Não-reembolso de PIX: pagamentos efetuados via PIX são imediatos e definitivos. O Usuário declara estar ciente e concorda que pagamentos via PIX NÃO SÃO REEMBOLSÁVEIS em nenhuma hipótese, inclusive nos casos de desistência, falta de uso, cancelamento ou descontentamento com o serviço.",
      "O não pagamento poderá acarretar suspensão ou cancelamento do acesso.",
    ],
  },
  {
    title: "8. CADASTRO E USO DA PLATAFORMA",
    items: [
      "O Usuário realizará o cadastro na plataforma e receberá um código de verificação por e-mail.",
      "Após informar o código de verificação na Plataforma, será direcionado para o cadastro do método de pagamento, que poderá ser: Pix recorrente ou Cartão de Crédito.",
      "A proteção da senha de acesso criada pelo Usuário é de sua exclusiva responsabilidade.",
      "O Usuário receberá mensagem no seu número de whatsapp cadastrado e poderá enviar todas as informações, dados, imagens de despesas, etc., por meio deste aplicativo. As informações serão automaticamente lançadas na Plataforma para compor os indicadores financeiros do Usuário.",
    ],
  },
  {
    title: "9. INTEGRAÇÕES",
    items: [
      "A Plataforma é integrada com os seguintes sistemas: Whatsapp (META): o Usuário enviará as informações por meio do whatsapp e os dados serão automaticamente lançados na Plataforma. ASAAS: a Plataforma adota este sistema de solução de pagamento para recebimento e gestão das mensalidades. Google Agenda: a Plataforma poderá fazer integração com a agenda do Google para enviar lembretes de compromissos ao Usuário.",
    ],
  },
  {
    title: "10. PROTEÇÃO DE DADOS PESSOAIS (LGPD)",
    items: [
      "O tratamento de dados pessoais observará a Lei nº 13.709/2018 (Lei Geral de Proteção de Dados – LGPD).",
      "A Plataforma trata os seguintes dados pessoais: Nome, CPF, E-mail, Telefone celular, Endereço.",
      "Os dados são tratados para: viabilizar o funcionamento da Plataforma; gerar análises financeiras automatizadas; melhorar a experiência do Usuário.",
      "O Fornecedor adota medidas técnicas e administrativas de segurança da informação compatíveis com o estado da tecnologia.",
      "O Usuário poderá exercer seus direitos legais de acesso, correção ou exclusão mediante solicitação.",
    ],
  },
  {
    title: "11. PROPRIEDADE INTELECTUAL",
    items: [
      "Todos os sistemas, algoritmos, interfaces, relatórios e funcionalidades pertencem exclusivamente ao Fornecedor.",
      "É vedado: copiar ou reproduzir a Plataforma; tentar acessar o código-fonte; utilizar a tecnologia para fins concorrenciais.",
    ],
  },
  {
    title: "12. DISPONIBILIDADE E LIMITAÇÕES TECNOLÓGICAS",
    items: [
      "A Plataforma depende de serviços de internet e infraestrutura de terceiros, podendo ocorrer interrupções, atualizações ou indisponibilidades técnicas.",
      "O Fornecedor não garante funcionamento ininterrupto ou livre de erros.",
    ],
  },
];

function LegalFooter() {
  return (
    <div className="border-t border-purple-100 pt-4 space-y-1 text-[13px] sm:text-sm text-gray-500">
      <p className="font-semibold text-purple-800">IAFÉ TECNOLOGIA</p>
      <p>
        <a
          href="mailto:comercial@iafeoficial.com"
          className="text-purple-700 hover:underline break-all"
        >
          comercial@iafeoficial.com
        </a>
      </p>
      <p>Versão: fevereiro/2026</p>
    </div>
  );
}

function SharedBody({
  closingTitle,
  closingItems,
}: {
  closingTitle: string;
  closingItems: string[];
}) {
  return (
    <>
      {SHARED_SECTIONS.map((section) => (
        <Section key={section.title} title={section.title}>
          <BulletList items={section.items} />
        </Section>
      ))}
      <Section title={closingTitle}>
        <BulletList items={closingItems} />
      </Section>
      <Section title="14. LEGISLAÇÃO APLICÁVEL E FORO">
        <BulletList
          items={[
            "Este documento será regido pelas leis da República Federativa do Brasil.",
            "Fica eleito o foro da comarca de São Luís, MA, com renúncia a qualquer outro, para dirimir eventuais controvérsias.",
          ]}
        />
      </Section>
      <Section title="15. DISPOSIÇÃO FINAL">
        <BulletList
          items={[
            "A Plataforma é instrumento de organização e educação financeira, cabendo exclusivamente ao Usuário a gestão real de sua vida econômica, a validação das informações inseridas e a tomada de decisões.",
          ]}
        />
      </Section>
      <LegalFooter />
    </>
  );
}

function TermsContent() {
  return (
    <div className="space-y-5 sm:space-y-6">
      <p className="text-[13px] sm:text-sm text-gray-600 leading-relaxed break-words [overflow-wrap:anywhere]">
        Estes Termos de Uso (&quot;Termos&quot;) regulam o acesso e a utilização da plataforma
        digital de gestão financeira pessoal IAFÉ FINANCAS (&quot;Plataforma&quot;), disponibilizada
        por IAFÉ TECNOLOGIA LTDA, pessoa jurídica de direito privado, inscrita no CNPJ sob n°
        57.129.684/0001-43, com sede na Av. São Luis Rei De Franca, Dom Center, loja 28, São
        Luís, MA, CEP 65.065-470 (&quot;Fornecedor&quot;).
      </p>
      <p className="text-[13px] sm:text-sm text-gray-600 leading-relaxed break-words">
        Ao acessar ou utilizar a Plataforma, o Usuário declara ter lido, compreendido e
        concordado integralmente com estes Termos.
      </p>
      <SharedBody
        closingTitle="13. ALTERAÇÕES DESTES TERMOS"
        closingItems={[
          "Estes Termos poderão ser atualizados a qualquer momento para refletir melhorias tecnológicas, adequações legais ou mudanças de serviço.",
          "A continuidade de uso da Plataforma após alteração caracteriza concordância com a nova versão.",
        ]}
      />
    </div>
  );
}

function PrivacyContent() {
  return (
    <div className="space-y-5 sm:space-y-6">
      <p className="text-[13px] sm:text-sm text-gray-600 leading-relaxed break-words [overflow-wrap:anywhere]">
        Esta Política de Privacidade regula o tratamento de dados pessoais no acesso e
        utilização da plataforma digital de gestão financeira pessoal IAFÉ FINANCAS
        (&quot;Plataforma&quot;), disponibilizada por IAFÉ TECNOLOGIA LTDA, pessoa jurídica de direito
        privado, inscrita no CNPJ sob n° 57.129.684/0001-43, com sede na Av. São Luis Rei De
        Franca, Dom Center, loja 28, São Luís, MA, CEP 65.065-470 (&quot;Fornecedor&quot;).
      </p>
      <p className="text-[13px] sm:text-sm text-gray-600 leading-relaxed break-words">
        Ao acessar ou utilizar a Plataforma, o Usuário declara ter lido, compreendido e
        concordado integralmente com esta Política de Privacidade.
      </p>
      <SharedBody
        closingTitle="13. ALTERAÇÕES DESTA POLÍTICA"
        closingItems={[
          "Esta Política de Privacidade poderá ser atualizada a qualquer momento para refletir melhorias tecnológicas, adequações legais ou mudanças de serviço.",
          "A continuidade de uso da Plataforma após alteração caracteriza concordância com a nova versão.",
        ]}
      />
    </div>
  );
}

const DOC_META: Record<
  LegalDoc,
  { title: string; description: string; Content: () => ReactNode }
> = {
  terms: {
    title: "Termos de Uso",
    description: "IAFÉ FINANÇAS — condições de acesso e utilização da plataforma",
    Content: TermsContent,
  },
  privacy: {
    title: "Política de Privacidade",
    description: "IAFÉ FINANÇAS — tratamento de dados pessoais",
    Content: PrivacyContent,
  },
};

export default function LegalModal({ open, onOpenChange, doc }: LegalModalProps) {
  const meta = doc ? DOC_META[doc] : null;
  const Content = meta?.Content;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={[
          "p-0 gap-0 overflow-hidden border-purple-100 bg-white shadow-xl",
          "flex flex-col",
          // Mobile: almost full-screen sheet, no translate overflow
          "fixed inset-x-3 top-[max(0.75rem,env(safe-area-inset-top))] bottom-[max(0.75rem,env(safe-area-inset-bottom))]",
          "w-auto max-w-none h-auto max-h-none translate-x-0 translate-y-0 left-3 right-3",
          "rounded-2xl",
          // Desktop: centered card
          "sm:inset-auto sm:left-1/2 sm:top-1/2 sm:right-auto sm:bottom-auto",
          "sm:w-[min(42rem,calc(100vw-2rem))] sm:max-w-2xl",
          "sm:h-auto sm:max-h-[min(80vh,720px)]",
          "sm:translate-x-[-50%] sm:translate-y-[-50%]",
        ].join(" ")}
        data-testid="legal-modal"
      >
        {meta && Content && (
          <>
            <DialogHeader className="shrink-0 border-b border-purple-100 bg-gradient-to-r from-purple-50 to-white px-4 pt-4 pb-3 pr-12 text-left sm:px-6 sm:pt-5 sm:pb-4">
              <DialogTitle className="text-base sm:text-xl font-black text-purple-800 leading-snug break-words">
                {meta.title}
              </DialogTitle>
              <DialogDescription className="text-xs sm:text-sm text-gray-500 break-words">
                {meta.description}
              </DialogDescription>
            </DialogHeader>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-6 sm:py-5 [-webkit-overflow-scrolling:touch]">
              <Content />
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

export type { LegalDoc };
