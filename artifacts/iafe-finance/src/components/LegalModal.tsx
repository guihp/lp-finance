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
      <h3 className="text-sm font-bold text-purple-800 tracking-wide">{title}</h3>
      <div className="space-y-2 text-sm text-gray-600 leading-relaxed">{children}</div>
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc pl-5 space-y-1.5 marker:text-purple-500">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

function TermsContent() {
  return (
    <div className="space-y-6 pr-1">
      <p>
        Estes Termos de Uso (&quot;Termos&quot;) regulam o acesso e a utilização da plataforma
        digital de gestão financeira pessoal IAFÉ FINANCAS (&quot;Plataforma&quot;), disponibilizada
        por IAFÉ TECNOLOGIA LTDA, pessoa jurídica de direito privado, inscrita no CNPJ sob n°
        57.129.684/0001-43, com sede na Av. São Luis Rei De Franca, Dom Center, loja 28, São
        Luís, MA, CEP 65.065-470 (&quot;Fornecedor&quot;).
      </p>
      <p>
        Ao acessar ou utilizar a Plataforma, o Usuário declara ter lido, compreendido e
        concordado integralmente com estes Termos.
      </p>

      <Section title="1. OBJETO DA PLATAFORMA">
        <BulletList
          items={[
            "A Plataforma consiste em ferramenta tecnológica destinada à organização, categorização e visualização de informações financeiras pessoais, mediante inserção manual de dados ou envio de documentos e imagens pelo Usuário.",
            "A Plataforma utiliza recursos de inteligência artificial e automação para: identificar despesas a partir de imagens de notas fiscais, recibos ou faturas; classificar gastos por categorias (ex.: alimentação, transporte, lazer); consolidar receitas e despesas informadas; gerar relatórios, gráficos e análises comportamentais; apresentar sugestões automatizadas de organização financeira.",
            "A Plataforma não realiza movimentações bancárias, não acessa contas financeiras e não presta serviços bancários, de investimento, crédito ou consultoria financeira personalizada.",
          ]}
        />
      </Section>

      <Section title="2. NATUREZA MERAMENTE INFORMATIVA DAS ANÁLISES">
        <BulletList
          items={[
            "As análises, alertas, estimativas, previsões e sugestões apresentadas pela Plataforma: são geradas automaticamente por algoritmos; possuem caráter exclusivamente educativo, informativo e auxiliar; não constituem aconselhamento financeiro, contábil, jurídico ou de investimento.",
            "O Usuário reconhece que: decisões financeiras são de sua exclusiva responsabilidade; qualquer ação tomada com base nas informações da Plataforma ocorre por sua conta e risco.",
            "O Fornecedor não garante resultados financeiros, economia, redução de gastos ou melhoria patrimonial.",
          ]}
        />
      </Section>

      <Section title="3. RESPONSABILIDADE PELAS INFORMAÇÕES INSERIDAS">
        <BulletList
          items={[
            "Todos os dados inseridos na Plataforma são fornecidos diretamente pelo Usuário, que declara: serem verdadeiros, completos e atualizados; possuir legitimidade para inseri-los.",
            "O Fornecedor: não valida, audita ou verifica a exatidão das informações; processa os dados confiando na boa-fé do Usuário.",
            "Informações incorretas, incompletas ou desatualizadas poderão gerar análises imprecisas, não sendo o Fornecedor responsável por quaisquer consequências.",
          ]}
        />
      </Section>

      <Section title="4. USO DE IMAGENS E DOCUMENTOS">
        <BulletList
          items={[
            "O Usuário poderá enviar imagens de documentos financeiros, como: notas fiscais; recibos; faturas de cartão; comprovantes de pagamento.",
            "Tais arquivos serão processados por tecnologia de reconhecimento automatizado para extração de dados financeiros a partir do lançamento da informação por whatsapp.",
            "O Usuário declara possuir autorização para compartilhar tais documentos e se responsabiliza por eventual envio indevido de dados de terceiros.",
          ]}
        />
      </Section>

      <Section title="5. FUNCIONALIDADE DE GESTÃO FINANCEIRA COMPARTILHADA">
        <BulletList
          items={[
            "A Plataforma permite o compartilhamento de acesso entre Usuários para gestão financeira conjunta (ex.: cônjuges, companheiros, familiares ou terceiros autorizados).",
            "O compartilhamento somente ocorrerá mediante: convite formal dentro da Plataforma; e aceite expresso do Usuário convidado.",
            "Ao autorizar o compartilhamento, o Usuário reconhece que o terceiro poderá: visualizar informações financeiras; inserir ou editar dados; gerar relatórios conjuntos.",
            "O Fornecedor não se responsabiliza por: conflitos decorrentes do uso compartilhado; decisões tomadas por qualquer dos Usuários; utilização indevida das informações por pessoas autorizadas.",
            "A revogação do acesso poderá ser feita a qualquer momento pelo Usuário concedente.",
          ]}
        />
      </Section>

      <Section title="6. LIMITAÇÃO DE RESPONSABILIDADE">
        <BulletList
          items={[
            "O Fornecedor não será responsável por: decisões financeiras tomadas pelo Usuário; prejuízos decorrentes de interpretação das análises; falhas originadas de dados inseridos incorretamente; expectativas subjetivas de economia ou desempenho financeiro.",
            "A Plataforma é disponibilizada como ferramenta de apoio organizacional, e não como substituta de planejamento profissional.",
            "Em nenhuma hipótese o Fornecedor responderá por lucros cessantes, danos indiretos ou perdas financeiras decorrentes do uso da Plataforma.",
          ]}
        />
      </Section>

      <Section title="7. ASSINATURA E CONDIÇÕES DE USO">
        <BulletList
          items={[
            "O acesso à Plataforma é disponibilizado mediante assinatura, conforme plano contratado.",
            "Cartão de crédito: cobrança recorrente automática após o período gratuito (trial) de 7 dias. O Usuário pode cancelar a renovação a qualquer momento; em caso de cancelamento, a assinatura permanece válida até o fim do período já pago e não há reembolso proporcional do período em curso.",
            "PIX: pagamento avulso que libera 30 (trinta) dias corridos de acesso a partir da confirmação. Não há renovação automática — ao final dos 30 dias, o Usuário deverá gerar nova cobrança PIX dentro da Plataforma para continuar utilizando o serviço.",
            "Não-reembolso de PIX: pagamentos efetuados via PIX são imediatos e definitivos. O Usuário declara estar ciente e concorda que pagamentos via PIX NÃO SÃO REEMBOLSÁVEIS em nenhuma hipótese, inclusive nos casos de desistência, falta de uso, cancelamento ou descontentamento com o serviço.",
            "O não pagamento poderá acarretar suspensão ou cancelamento do acesso.",
          ]}
        />
      </Section>

      <Section title="8. CADASTRO E USO DA PLATAFORMA">
        <BulletList
          items={[
            "O Usuário realizará o cadastro na plataforma e receberá um código de verificação por e-mail.",
            "Após informar o código de verificação na Plataforma, será direcionado para o cadastro do método de pagamento, que poderá ser: Pix recorrente ou Cartão de Crédito.",
            "A proteção da senha de acesso criada pelo Usuário é de sua exclusiva responsabilidade.",
            "O Usuário receberá mensagem no seu número de whatsapp cadastrado e poderá enviar todas as informações, dados, imagens de despesas, etc., por meio deste aplicativo. As informações serão automaticamente lançadas na Plataforma para compor os indicadores financeiros do Usuário.",
          ]}
        />
      </Section>

      <Section title="9. INTEGRAÇÕES">
        <BulletList
          items={[
            "A Plataforma é integrada com os seguintes sistemas: Whatsapp (META): o Usuário enviará as informações por meio do whatsapp e os dados serão automaticamente lançados na Plataforma. ASAAS: a Plataforma adota este sistema de solução de pagamento para recebimento e gestão das mensalidades. Google Agenda: a Plataforma poderá fazer integração com a agenda do Google para enviar lembretes de compromissos ao Usuário.",
          ]}
        />
      </Section>

      <Section title="10. PROTEÇÃO DE DADOS PESSOAIS (LGPD)">
        <BulletList
          items={[
            "O tratamento de dados pessoais observará a Lei nº 13.709/2018 (Lei Geral de Proteção de Dados – LGPD).",
            "A Plataforma trata os seguintes dados pessoais: Nome, CPF, E-mail, Telefone celular, Endereço.",
            "Os dados são tratados para: viabilizar o funcionamento da Plataforma; gerar análises financeiras automatizadas; melhorar a experiência do Usuário.",
            "O Fornecedor adota medidas técnicas e administrativas de segurança da informação compatíveis com o estado da tecnologia.",
            "O Usuário poderá exercer seus direitos legais de acesso, correção ou exclusão mediante solicitação.",
          ]}
        />
      </Section>

      <Section title="11. PROPRIEDADE INTELECTUAL">
        <BulletList
          items={[
            "Todos os sistemas, algoritmos, interfaces, relatórios e funcionalidades pertencem exclusivamente ao Fornecedor.",
            "É vedado: copiar ou reproduzir a Plataforma; tentar acessar o código-fonte; utilizar a tecnologia para fins concorrenciais.",
          ]}
        />
      </Section>

      <Section title="12. DISPONIBILIDADE E LIMITAÇÕES TECNOLÓGICAS">
        <BulletList
          items={[
            "A Plataforma depende de serviços de internet e infraestrutura de terceiros, podendo ocorrer interrupções, atualizações ou indisponibilidades técnicas.",
            "O Fornecedor não garante funcionamento ininterrupto ou livre de erros.",
          ]}
        />
      </Section>

      <Section title="13. ALTERAÇÕES DESTES TERMOS">
        <BulletList
          items={[
            "Estes Termos poderão ser atualizados a qualquer momento para refletir melhorias tecnológicas, adequações legais ou mudanças de serviço.",
            "A continuidade de uso da Plataforma após alteração caracteriza concordância com a nova versão.",
          ]}
        />
      </Section>

      <Section title="14. LEGISLAÇÃO APLICÁVEL E FORO">
        <BulletList
          items={[
            "Estes Termos serão regidos pelas leis da República Federativa do Brasil.",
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

      <div className="border-t border-purple-100 pt-4 space-y-1 text-sm text-gray-500">
        <p className="font-semibold text-purple-800">IAFÉ TECNOLOGIA</p>
        <p>
          <a
            href="mailto:comercial@iafeoficial.com"
            className="text-purple-700 hover:underline"
          >
            comercial@iafeoficial.com
          </a>
        </p>
        <p>Versão: fevereiro/2026</p>
      </div>
    </div>
  );
}

function PrivacyContent() {
  return (
    <div className="space-y-4 pr-1 text-sm text-gray-600 leading-relaxed">
      <p>
        O texto completo da Política de Privacidade ainda não foi fornecido. Assim que
        disponível, será exibido neste popup.
      </p>
      <p>
        Dúvidas sobre dados pessoais:{" "}
        <a
          href="mailto:comercial@iafeoficial.com"
          className="text-purple-700 font-medium hover:underline"
        >
          comercial@iafeoficial.com
        </a>
      </p>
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
        className="w-[calc(100%-1.5rem)] max-w-2xl max-h-[85dvh] sm:max-h-[80vh] p-0 gap-0 overflow-hidden rounded-2xl border-purple-100 bg-white shadow-xl"
        data-testid="legal-modal"
      >
        {meta && Content && (
          <>
            <DialogHeader className="sticky top-0 z-10 border-b border-purple-100 bg-gradient-to-r from-purple-50 to-white px-5 pt-5 pb-4 pr-12 text-left sm:px-6">
              <DialogTitle className="text-lg sm:text-xl font-black text-purple-800">
                {meta.title}
              </DialogTitle>
              <DialogDescription className="text-xs sm:text-sm text-gray-500">
                {meta.description}
              </DialogDescription>
            </DialogHeader>
            <div className="overflow-y-auto overscroll-contain px-5 py-5 sm:px-6 sm:py-6">
              <Content />
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

export type { LegalDoc };
