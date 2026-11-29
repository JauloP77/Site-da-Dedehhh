import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export function Terms() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
        <Link
          to="/"
          className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Voltar ao site
        </Link>

        <h1 className="font-display text-4xl font-semibold sm:text-5xl">Termos de Uso</h1>
        <p className="mt-3 text-sm text-muted-foreground">Última atualização: novembro de 2026</p>

        <div className="prose-custom mt-10 space-y-8 text-foreground/85">

          <section>
            <h2>1. Partes</h2>
            <p>
              Estes Termos de Uso regulam a relação entre <strong>Adeline Rocha Dornelles</strong>{" "}
              (CPF 865.372.020-00, Florianópolis – SC, doravante "Professora") e o usuário que
              acessa este site e/ou utiliza os serviços de aulas particulares de inglês
              (doravante "Aluno" ou "Responsável").
            </p>
          </section>

          <section>
            <h2>2. Objeto</h2>
            <p>
              A Professora oferece aulas particulares de língua inglesa, exclusivamente no formato{" "}
              <strong>online ao vivo</strong>, para crianças, adolescentes e adultos, em todos os
              níveis (do iniciante ao avançado), conforme descrito neste site.
            </p>
          </section>

          <section>
            <h2>3. Formulários e Pré-matrícula</h2>
            <ul>
              <li>
                O preenchimento do formulário de <strong>Aula Experimental</strong> ou de{" "}
                <strong>Pré-matrícula</strong> não garante automaticamente vaga ou agendamento.
              </li>
              <li>
                A confirmação será feita pela Professora via WhatsApp após análise da disponibilidade
                e do perfil informado.
              </li>
              <li>
                O Aluno (ou Responsável, quando menor de 18 anos) deve fornecer informações
                verdadeiras e atualizadas.
              </li>
            </ul>
          </section>

          <section>
            <h2>4. Aula Experimental</h2>
            <p>
              A aula experimental é oferecida como oportunidade de conhecer a metodologia e a
              Professora. Sua realização não implica obrigação de matrícula por nenhuma das partes.
              As condições (gratuidade, duração) serão definidas e comunicadas pela Professora no
              contato via WhatsApp.
            </p>
          </section>

          <section>
            <h2>5. Cancelamento e Reagendamento</h2>
            <ul>
              <li>
                Cancelamentos ou reagendamentos devem ser comunicados com antecedência mínima de{" "}
                <strong>24 horas</strong> pelo WhatsApp.
              </li>
              <li>
                Cancelamentos com menos de 24 horas de antecedência ou ausências sem aviso podem
                implicar cobrança da aula, a critério da Professora.
              </li>
              <li>
                Em caso de impedimento por parte da Professora, a aula será remarcada sem ônus ao
                Aluno.
              </li>
            </ul>
          </section>

          <section>
            <h2>6. Pagamento</h2>
            <p>
              Os valores, formas de pagamento e periodicidade serão informados diretamente pela
              Professora via WhatsApp antes do início das aulas regulares. O não pagamento na data
              acordada poderá resultar na suspensão das aulas.
            </p>
          </section>

          <section>
            <h2>7. Responsabilidades</h2>
            <p><strong>Da Professora:</strong></p>
            <ul>
              <li>Ministrar aulas com qualidade, pontualidade e dedicação;</li>
              <li>Manter sigilo sobre informações pessoais do Aluno;</li>
              <li>Comunicar eventuais imprevistos com antecedência.</li>
            </ul>
            <p><strong>Do Aluno / Responsável:</strong></p>
            <ul>
              <li>Garantir conexão à internet adequada para as aulas online;</li>
              <li>Respeitar os horários acordados;</li>
              <li>Tratar a Professora com respeito e urbanidade.</li>
            </ul>
          </section>

          <section>
            <h2>8. Propriedade Intelectual</h2>
            <p>
              Todo o conteúdo produzido e compartilhado pela Professora (materiais, exercícios,
              gravações, apresentações) é de sua propriedade intelectual exclusiva e não pode ser
              reproduzido, distribuído ou comercializado sem autorização prévia e por escrito.
            </p>
          </section>

          <section>
            <h2>9. Limitação de Responsabilidade</h2>
            <p>
              A Professora não se responsabiliza por resultados específicos de aprendizagem, que
              dependem do esforço, dedicação e consistência do Aluno. O comprometimento do Aluno
              fora das aulas é fundamental para o progresso.
            </p>
          </section>

          <section>
            <h2>10. Vigência e Rescisão</h2>
            <p>
              Qualquer das partes pode encerrar a relação de prestação de serviços mediante aviso
              prévio de <strong>7 (sete) dias</strong>. Valores já pagos por aulas ainda não
              realizadas serão devolvidos proporcionalmente.
            </p>
          </section>

          <section>
            <h2>11. Foro</h2>
            <p>
              Estes Termos são regidos pela legislação brasileira. Fica eleito o foro da comarca de{" "}
              <strong>Florianópolis – Santa Catarina</strong> para dirimir eventuais controvérsias,
              com renúncia expressa a qualquer outro, por mais privilegiado que seja.
            </p>
          </section>

          <section>
            <h2>12. Contato</h2>
            <p>
              Dúvidas sobre estes Termos:{" "}
              <a href="mailto:adelinerrocha@gmail.com">adelinerrocha@gmail.com</a>
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}
