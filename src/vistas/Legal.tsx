import type { ReactNode } from "react";

/** Aviso legal de la demostración: quién responde, privacidad, almacenamiento en el navegador y términos de uso.
 *  Se puede abrir sin iniciar sesión (#legal). Describe solo lo que hace este prototipo; si cambia el código
 *  (otro proveedor de modelo, analíticas, cookies), hay que actualizar este texto. */
export default function Legal({ onVolver }: { onVolver: () => void }) {
  return (
    <div className="h-full overflow-auto bg-bg">
      <article className="mx-auto flex max-w-[760px] flex-col gap-6 px-5 py-8 leading-relaxed">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1>Aviso legal y de privacidad</h1>
          <button type="button" className="btn btn-sm" onClick={onVolver}>
            Volver a la aplicación
          </button>
        </div>

        <Seccion titulo="Qué es este sitio">
          <p>
            AgentGuard es un prototipo académico del curso Fundamentos de Seguridad de la Información de la Escuela
            Colombiana de Ingeniería Julio Garavito. Muestra cómo controlar lo que puede hacer un agente de
            inteligencia artificial que usa herramientas.
          </p>
          <p>
            <b>ANDIMARKET S.A.S. es una empresa ficticia</b> que sirve de caso de estudio. Sus pedidos, clientes,
            correos y acciones son simulados: nada de lo que hace el agente afecta a personas ni a sistemas reales.
          </p>
          <p>
            No es un servicio comercial: no se vende nada ni se cobra nada, así que no hay pagos ni reembolsos. El
            código y el contacto con el equipo están en{" "}
            <a className="text-brand underline" href="https://github.com/AgentGuard-FDSI" target="_blank" rel="noreferrer">
              github.com/AgentGuard-FDSI
            </a>
            .
          </p>
        </Seccion>

        <Seccion titulo="Privacidad: qué datos se tratan">
          <ul className="list-disc pl-5">
            <li>El usuario de demostración con el que inicias sesión. Las cuentas son de prueba y no piden datos personales.</li>
            <li>Las instrucciones que escribes al asistente y las decisiones de AgentGuard sobre ellas.</li>
            <li>
              Si una instrucción pide datos confidenciales, se avisa al área de Tecnología con un extracto corto del
              texto.
            </li>
          </ul>
          <p>
            <b>Para qué:</b> solo para demostrar y evaluar AgentGuard. <b>Dónde:</b> en bases locales del equipo que
            ejecuta la demostración. El registro de auditoría es de solo añadir, a propósito: así se nota si alguien lo
            altera.
          </p>
          <p>
            <b>Terceros:</b> si quien ejecuta la demostración configura un modelo remoto (Gemini de Google o Groq), las
            instrucciones se envían a ese proveedor y quedan sujetas a sus condiciones. Con el modelo simulado no sale
            nada del equipo. Los datos no se venden ni se comparten con nadie más.
          </p>
          <p>
            <b>No escribas datos personales reales</b>, tuyos ni de otras personas: usa solo datos ficticios.
          </p>
          <p>
            En Colombia aplican la Ley 1581 de 2012 y el Decreto 1377 de 2013. Puedes pedir conocer, actualizar o
            suprimir lo que hayas escrito; la supresión se hace borrando las bases locales de la demostración.
          </p>
        </Seccion>

        <Seccion titulo="Cookies y almacenamiento en el navegador">
          <p>
            Este sitio <b>no usa cookies</b>, ni analíticas, ni publicidad, ni rastreadores de terceros. Solo guarda el
            token de tu sesión en el almacenamiento de la pestaña (sessionStorage): se borra al cerrar sesión o al
            cerrar la pestaña. Como es lo estrictamente necesario para que funcione el inicio de sesión, no se pide
            consentimiento de cookies.
          </p>
        </Seccion>

        <Seccion titulo="Términos de uso">
          <ul className="list-disc pl-5">
            <li>Uso educativo y de demostración. No es un producto listo para producción.</li>
            <li>
              AgentGuard reduce riesgos, pero no detecta todos los ataques: el verificador de entrada se puede evadir
              reformulando el texto, y la inyección indirecta depende de los límites por argumento y de la aprobación
              humana.
            </li>
            <li>No uses la demostración para atacar sistemas ajenos ni para procesar datos reales.</li>
            <li>
              El código es público para consulta. Los repositorios todavía no declaran una licencia, así que reutilizarlo
              requiere permiso del equipo.
            </li>
          </ul>
        </Seccion>
      </article>
    </div>
  );
}

function Seccion({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-2.5">
      <h2>{titulo}</h2>
      {children}
    </section>
  );
}
