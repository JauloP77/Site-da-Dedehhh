import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
        <Link
          to="/"
          className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Voltar ao site
        </Link>

        <h1 className="font-display text-4xl font-semibold sm:text-5xl">Política de Privacidade</h1>
        <p className="mt-3 text-sm text-muted-foreground">Última atualização: novembro de 2026</p>

        <div className="prose-custom mt-10 space-y-8 text-foreground/85">

          <section>
            <h2>1. Identificação do Responsável pelo Tratamento</h2>
            <p>
              Os dados coletados neste site são tratados por:
            </p>
            <ul>
              <li><strong>Nome:</strong> Adeline Rocha Dornelles</li>
              <li><strong>CPF:</strong> 865.372.020-00</li>
              <li><strong>Localização:</strong> Florianópolis – Santa Catarina, Brasil</li>
              <li><strong>E-mail para contato de dados:</strong>{" "}
                <a href="mailto:adelinerrocha@gmail.com">adelinerrocha@gmail.com</a>
              </li>
            </ul>
          </section>

          <section>
            <h2>2. Dados Coletados e Finalidade</h2>
            <p>Coletamos apenas os dados necessários para as finalidades descritas abaixo:</p>
            <table>
              <thead>
                <tr><th>Dado</th><th>Finalidade</th></tr>
              </thead>
              <tbody>
                <tr><td>Nome completo</td><td>Identificação e comunicação</td></tr>
                <tr><td>Idade</td><td>Adequação da metodologia ao perfil do aluno</td></tr>
                <tr><td>E-mail</td><td>Envio de confirmações e informações</td></tr>
                <tr><td>WhatsApp</td><td>Contato e agendamento de aulas</td></tr>
                <tr><td>Nível de inglês / objetivos</td><td>Personalização das aulas</td></tr>
                <tr><td>Disponibilidade de horário</td><td>Agendamento</td></tr>
                <tr><td>Nome do responsável (menores)</td><td>Conformidade legal</td></tr>
                <tr><td>Data e hora do envio</td><td>Registro de consentimento (LGPD)</td></tr>
              </tbody>
            </table>
            <p>
              <strong>Base legal:</strong> consentimento expresso do titular (art. 7°, I da LGPD —
              Lei 13.709/2018).
            </p>
          </section>

          <section>
            <h2>3. Armazenamento e Segurança</h2>
            <p>
              Os dados são armazenados em banco de dados seguro na plataforma{" "}
              <strong>Supabase</strong> (infraestrutura AWS, região São Paulo), com criptografia em
              trânsito (TLS) e em repouso. O acesso é restrito exclusivamente à responsável pelo
              tratamento.
            </p>
            <p>
              Os dados serão mantidos pelo prazo necessário à prestação do serviço e, após encerrado
              o vínculo, pelo período de até <strong>5 (cinco) anos</strong> para fins de registro,
              salvo obrigação legal diversa ou solicitação de exclusão pelo titular.
            </p>
          </section>

          <section>
            <h2>4. Compartilhamento de Dados</h2>
            <p>
              Seus dados <strong>não são vendidos, alugados ou compartilhados</strong> com terceiros
              para fins comerciais. O compartilhamento ocorre apenas nas seguintes situações:
            </p>
            <ul>
              <li>Obrigação legal ou determinação judicial;</li>
              <li>Prestadores de serviço técnico indispensáveis (ex.: infraestrutura de hospedagem),
                que tratam os dados exclusivamente conforme nossas instruções.</li>
            </ul>
          </section>

          <section>
            <h2>5. Direitos do Titular</h2>
            <p>Nos termos da LGPD, você tem direito a:</p>
            <ul>
              <li><strong>Confirmação</strong> da existência de tratamento;</li>
              <li><strong>Acesso</strong> aos dados tratados;</li>
              <li><strong>Correção</strong> de dados incompletos, inexatos ou desatualizados;</li>
              <li><strong>Anonimização, bloqueio ou eliminação</strong> de dados desnecessários;</li>
              <li><strong>Portabilidade</strong> dos dados a outro fornecedor;</li>
              <li><strong>Eliminação</strong> dos dados tratados com base em consentimento;</li>
              <li><strong>Revogação do consentimento</strong> a qualquer momento;</li>
              <li><strong>Oposição</strong> ao tratamento em desacordo com a lei.</li>
            </ul>
            <p>
              Para exercer qualquer desses direitos, envie um e-mail para{" "}
              <a href="mailto:adelinerrocha@gmail.com">adelinerrocha@gmail.com</a> identificando-se
              e descrevendo sua solicitação. Responderemos em até 15 dias úteis.
            </p>
          </section>

          <section>
            <h2>6. Cookies e Tecnologias de Rastreamento</h2>
            <p>
              Este site <strong>não utiliza cookies de rastreamento ou publicidade</strong>. Podem
              ser utilizados cookies técnicos estritamente necessários ao funcionamento do site.
            </p>
          </section>

          <section>
            <h2>7. Alterações nesta Política</h2>
            <p>
              Esta Política pode ser atualizada a qualquer momento. A data de "última atualização"
              no topo indica quando ocorreu a revisão mais recente. Recomendamos consulta periódica.
            </p>
          </section>

          <section>
            <h2>8. Contato e Autoridade de Proteção</h2>
            <p>
              Dúvidas sobre esta Política:{" "}
              <a href="mailto:adelinerrocha@gmail.com">adelinerrocha@gmail.com</a>.
            </p>
            <p>
              Se considerar que seus dados estão sendo tratados em desacordo com a legislação, você
              pode apresentar reclamação à{" "}
              <strong>Autoridade Nacional de Proteção de Dados (ANPD)</strong>:{" "}
              <a href="https://www.gov.br/anpd" target="_blank" rel="noreferrer">
                www.gov.br/anpd
              </a>
              .
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}
